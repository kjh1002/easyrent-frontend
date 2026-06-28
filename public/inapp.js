(function () {
  var ua = navigator.userAgent || '';
  var isInApp = /KAKAOTALK|Instagram/i.test(ua);
  if (isInApp) {
    // iOS: 카카오 인앱브라우저에서 외부 Safari로 열기
    if (/iPhone|iPad|iPod/i.test(ua)) {
      location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(location.href);
      // 스킴 실행 후 페이지가 남아있는 경우 안내 표시
      setTimeout(function () {
        document.getElementById('inapp-guide').classList.add('show');
      }, 1000);
    }
    // Android: intent 스킴으로 외부 브라우저 실행
    else if (/Android/i.test(ua)) {
      location.href = 'intent://' + location.host + location.pathname + location.search + '#Intent;scheme=' + location.protocol.replace(':', '') + ';end';
      setTimeout(function () {
        document.getElementById('inapp-guide').classList.add('show');
      }, 1000);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var copyBtn = document.getElementById('inapp-guide-copy');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', function () {
      var btn = document.getElementById('inapp-guide-copy');
      var url = location.href;

      function onSuccess() {
        btn.textContent = '복사 완료';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.textContent = '주소 복사하기';
          btn.classList.remove('copied');
        }, 2000);
      }

      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(onSuccess).catch(function () { fallback(); });
      } else {
        fallback();
      }

      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try { document.execCommand('copy'); onSuccess(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });
})();
