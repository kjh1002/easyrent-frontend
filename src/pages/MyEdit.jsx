import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import HeaderSimple from '../components/_common/HeaderSimple'
import EditName from '../components/myEdit/EditName';
import EditEmail from '../components/myEdit/EditEmail';
import EditPhone from '../components/myEdit/EditPhone';
import EditBirth from '../components/myEdit/EditBirth';
import FooterEditName from '../components/myEdit/FooterEditName';
import FooterEditEmail from '../components/myEdit/FooterEditEmail';
import FooterEditPhone from '../components/myEdit/FooterEditPhone';
import FooterEditBirth from '../components/myEdit/FooterEditBirth';
import ToastFail from '../components/_common/ToastFail'

import '../styles/myEdit/MyEdit.css'

const EDIT_CONFIG = {
  name: {
    title: '이름',
    content: EditName,
    footer: FooterEditName,
  },
  email: {
    title: '이메일',
    content: EditEmail,
    footer: FooterEditEmail,
  },
  phone: {
    title: '휴대폰 번호',
    content: EditPhone,
    footer: FooterEditPhone,
  },
  birth: {
    title: '생년월일',
    content: EditBirth,
    footer: FooterEditBirth,
  },
};

export default function MyEdit() {
  const { type } = useParams();
  const [toastTrigger, setToastTrigger] = useState(0)

  const config = EDIT_CONFIG[type];

  if (!config) {
    return <div>잘못된 접근입니다.</div>;
  }

  const ContentComponent = config.content;
  const FooterComponent = config.footer;

  return (
    <div className='myEdit'>
      <ToastFail trigger={toastTrigger} text={'잠시 후 시도해주세요'} />
      <HeaderSimple title={config.title + " 변경"} />
      <div className='myEdit-content'>
        <ContentComponent onToast={() => setToastTrigger(prev => prev + 1)} />
      </div>
      <FooterComponent />
    </div>
  )
}
