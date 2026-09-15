// Run: node --experimental-vm-modules --test tests/firebase.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createContext, SourceTextModule, SyntheticModule } from 'node:vm';

const source = await readFile(new URL('../src/js/firebase.js', import.meta.url), 'utf8');
const flush = () => new Promise((resolve) => setImmediate(resolve));

async function setup({ native = false, supported = async () => true } = {}) {
  const calls = { support: 0, messaging: 0, subscribe: 0, unsubscribe: 0 };
  const context = createContext({ window: native ? { ReactNativeWebView: { postMessage() {} } } : {}, console });
  const app = new SyntheticModule(['initializeApp'], function () { this.setExport('initializeApp', () => ({})); }, { context });
  const messaging = new SyntheticModule(['isSupported', 'getMessaging', 'onMessage', 'getToken'], function () {
    this.setExport('isSupported', () => { calls.support++; return supported(); });
    this.setExport('getMessaging', () => { calls.messaging++; return {}; });
    this.setExport('onMessage', () => { calls.subscribe++; return () => { calls.unsubscribe++; }; });
    this.setExport('getToken', async () => null);
  }, { context });
  const module = new SourceTextModule(source, { context, initializeImportMeta: (meta) => { meta.env = {}; } });
  await module.link((specifier) => {
    if (specifier === 'firebase/app') return app;
    if (specifier === 'firebase/messaging') return messaging;
    throw new Error(`Unexpected dependency: ${specifier}`);
  });
  await module.evaluate();
  return { firebase: module.namespace, calls };
}

test('RN WebView never initializes browser messaging', async () => {
  const { firebase, calls } = await setup({ native: true });
  const stop = firebase.onForegroundMessage(() => {});
  assert.equal(await firebase.getFCMToken(), null);
  await flush(); stop();
  assert.equal(calls.support, 0);
  assert.equal(calls.messaging, 0);
});
test('unsupported browsers safely skip messaging', async () => {
  const { firebase, calls } = await setup({ supported: async () => false });
  const stop = firebase.onForegroundMessage(() => {});
  await flush(); stop();
  assert.equal(calls.messaging, 0);
});
test('support detection errors do not break startup', async () => {
  const { firebase, calls } = await setup({ supported: async () => { throw new Error('IndexedDB unavailable'); } });
  assert.equal(await firebase.getFCMToken(), null);
  assert.equal(calls.messaging, 0);
});
test('disposing before support detection finishes leaves no subscription', async () => {
  let resolve;
  const supported = new Promise((done) => { resolve = done; });
  const { firebase, calls } = await setup({ supported: () => supported });
  const stop = firebase.onForegroundMessage(() => {});
  stop(); resolve(true); await flush();
  assert.equal(calls.subscribe, 0);
});
test('supported browsers subscribe and clean up', async () => {
  const { firebase, calls } = await setup();
  const stop = firebase.onForegroundMessage(() => {});
  await flush();
  assert.equal(calls.subscribe, 1);
  stop(); assert.equal(calls.unsubscribe, 1);
});
