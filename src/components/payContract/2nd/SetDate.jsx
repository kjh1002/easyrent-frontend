import { useEffect, useRef, useState } from 'react'

import iconInfoGray from '@img/pay/iconInfoGray.svg'

import CalendarManual from './CalendarManual'

import '../../../styles/payContract/2nd/SetDate.css'

export default function SetDate({ data, onSelectionChange, onInfoClick }) {
  const [manualDate, setManualDate] = useState(data?.manualDate || null);
  const [isCollapsed, setIsCollapsed] = useState(!!data?.manualDate);

  const isInitialized = useRef(false);
  useEffect(() => {
    if (data && !isInitialized.current) {
      isInitialized.current = true;
      setManualDate(data.manualDate || null);
      setIsCollapsed(!!data.manualDate);
    }
  }, [data]);

  const handleManualSelect = (date) => {
    setManualDate(date);
    onSelectionChange?.({ autoDay: null, manualDate: date });
    // 선택 직후 살짝 지연을 두어 selected 효과를 보여준 뒤 접기
    setTimeout(() => setIsCollapsed(true), 150);
  };

  const handleExpand = () => {
    setIsCollapsed(false);
  };

  return (
    <div className='setSecond-setDate'>
      <div className='setDate-titleSection'>
        <p className='setDate-title'>월세 납부 날짜</p>
        <div className='setDate-infoButton' onClick={onInfoClick}>
          <img className='info-icon' src={iconInfoGray} alt="" />
          <p className='info-text'>결제 안내</p>
        </div>
      </div>

      <div
        className={`setDate-selected ${isCollapsed && manualDate ? 'visible' : 'hidden'}`}
        onClick={handleExpand}
      >
        <p className='selected-date'>{manualDate}</p>
      </div>

      <div className={`setDate-calendarWrapper ${isCollapsed && manualDate ? 'collapsed' : 'expanded'}`}>
        <CalendarManual selectedDay={manualDate} onSelectDay={handleManualSelect} />
      </div>
    </div>
  )
}
