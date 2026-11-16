import { useEffect, useState } from 'react'

import arrowBlack from '@img/pay/calendarArrowBlack.svg'
import arrowGray from '@img/pay/calendarArrowGray.svg'

import { usePreSettlementFeatures } from '../../../js/hooks/usePreSettlementEnabled'
import '../../../styles/payContract/2nd/CalendarManual.css'

const TABLET_MIN_WIDTH = 690;

export default function CalendarManual({ selectedDay, onSelectDay }) {
  const today = new Date();
  const { earliestDueDate } = usePreSettlementFeatures();
  const selectedDate = selectedDay ? new Date(selectedDay) : null;

  const [isTablet, setIsTablet] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= TABLET_MIN_WIDTH : false
  );
  const [currentYear, setCurrentYear] = useState(selectedDate ? selectedDate.getFullYear() : today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(selectedDate ? selectedDate.getMonth() : today.getMonth());

  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${TABLET_MIN_WIDTH}px)`);
    const handler = (e) => setIsTablet(e.matches);
    setIsTablet(mql.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  // 당일 23:30 이 지나면 당일 선택 불가 (최소 선택일을 다음날로 이동)
  const isPastCutoff = today.getHours() > 23 || (today.getHours() === 23 && today.getMinutes() >= 30);
  const minDateOffset = isPastCutoff ? 1 : 0;
  const cutoffMinDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + minDateOffset);
  // 선정산이 꺼져 있으면 서버가 알려 주는 다음 영업일부터만 고를 수 있다(당일·영업일 없는 날짜는 결제 불가).
  const [y, m, d] = (earliestDueDate ?? '').split('-').map(Number);
  const serverMinDate = y ? new Date(y, m - 1, d) : cutoffMinDate;
  const minDate = serverMinDate > cutoffMinDate ? serverMinDate : cutoffMinDate;
  const maxDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30);

  const canGoPrev = () => {
    const prevMonth = new Date(currentYear, currentMonth - 1, 1);
    const minMonth = new Date(minDate.getFullYear(), minDate.getMonth(), 1);
    return prevMonth >= minMonth;
  };

  const canGoNext = () => {
    const nextMonth = new Date(currentYear, currentMonth + 1, 1);
    const maxMonth = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1);
    return nextMonth <= maxMonth;
  };

  const handlePrevMonth = () => {
    if (!canGoPrev()) return;
    if (currentMonth === 0) {
      setCurrentYear(currentYear - 1);
      setCurrentMonth(11);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (!canGoNext()) return;
    if (currentMonth === 11) {
      setCurrentYear(currentYear + 1);
      setCurrentMonth(0);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const formatDate = (year, month, day) => {
    const monthStr = String(month + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${monthStr}-${dayStr}`;
  };

  // 모바일 전용: 다음달 셀까지 채워서 6주 그리드 유지
  const generateMobileDays = () => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
    const days = [];

    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    for (let i = firstDay - 1; i >= 0; i--) {
      const day = prevMonthDays - i;
      const date = new Date(prevYear, prevMonth, day);
      const isSelectable = date >= minDate && date <= maxDate;
      days.push({ day, year: prevYear, month: prevMonth, isNone: !isSelectable, isOtherMonth: !isSelectable });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const isSelectable = date >= minDate && date <= maxDate;
      days.push({ day, year: currentYear, month: currentMonth, isNone: !isSelectable });
    }

    const totalCells = Math.ceil(days.length / 7) * 7;
    let nextMonthDay = 1;
    const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
    while (days.length < totalCells) {
      const date = new Date(nextYear, nextMonth, nextMonthDay);
      const isSelectable = date >= minDate && date <= maxDate;
      days.push({ day: nextMonthDay, year: nextYear, month: nextMonth, isNone: !isSelectable, isOtherMonth: !isSelectable });
      nextMonthDay++;
    }

    return days;
  };

  // 태블릿 전용: 빈 칸은 padding 으로 표시
  const generateTabletDays = (year, month) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push({ day: null, isPadding: true });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isSelectable = date >= minDate && date <= maxDate;
      days.push({ day, year, month, isNone: !isSelectable });
    }

    const totalCells = Math.ceil(days.length / 7) * 7;
    while (days.length < totalCells) {
      days.push({ day: null, isPadding: true });
    }

    return days;
  };

  const handleDayClick = (dayObj) => {
    if (dayObj.isPadding || dayObj.isNone || dayObj.isOtherMonth || dayObj.day === null) return;
    onSelectDay(formatDate(dayObj.year, dayObj.month, dayObj.day));
  };

  const renderGrid = (days) => {
    const rows = [];
    for (let i = 0; i < days.length; i += 7) {
      rows.push(days.slice(i, i + 7));
    }

    return (
      <div className='calendar-grid'>
        <div className='calendar-row'>
          <div className='row-day title red'>일</div>
          <div className='row-day title'>월</div>
          <div className='row-day title'>화</div>
          <div className='row-day title'>수</div>
          <div className='row-day title'>목</div>
          <div className='row-day title'>금</div>
          <div className='row-day title blue'>토</div>
        </div>
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className='calendar-row'>
            {row.map((dayObj, dayIndex) => {
              const dateStr = dayObj.isPadding ? null : formatDate(dayObj.year, dayObj.month, dayObj.day);
              return (
                <div
                  key={dayIndex}
                  className={`row-day ${dayObj.isPadding ? 'padding' : ''} ${dayObj.isOtherMonth ? 'other-month' : ''} ${dayObj.isNone && !dayObj.isOtherMonth ? 'none' : ''} ${dateStr && selectedDay === dateStr ? 'selected' : ''}`}
                  onClick={() => handleDayClick(dayObj)}
                >
                  {dayObj.day || ''}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  };

  if (isTablet) {
    const nextInfo = today.getMonth() === 11
      ? { year: today.getFullYear() + 1, month: 0 }
      : { year: today.getFullYear(), month: today.getMonth() + 1 };
    const months = [
      { year: today.getFullYear(), month: today.getMonth() },
      nextInfo,
    ];

    return (
      <div className='setSecond-calendar'>
        <div className='calendar-months'>
          {months.map(({ year, month }, idx) => (
            <div className='calendar-month' key={idx}>
              <div className='calendar-date'>
                <span className='date-text'>{year}년 {month + 1}월</span>
              </div>
              {renderGrid(generateTabletDays(year, month))}
            </div>
          ))}
        </div>

        <div className='calendar-notice red'>
          <p className='notice-text'>결제 취소는 <span className='highlight'>납부일 전날 23:00</span>까지만 가능해요</p>
        </div>
      </div>
    );
  }

  return (
    <div className='setSecond-calendar'>
      <div className='calendar-date'>
        <button className='date-arrow left' onClick={handlePrevMonth} disabled={!canGoPrev()}>
          <img className='arrow-image' src={canGoPrev() ? arrowBlack : arrowGray} alt='이전' />
        </button>
        <span className='date-text'>{currentYear}년 {currentMonth + 1}월</span>
        <button className='date-arrow' onClick={handleNextMonth} disabled={!canGoNext()}>
          <img className='arrow-image' src={canGoNext() ? arrowBlack : arrowGray} alt='다음' />
        </button>
      </div>

      {renderGrid(generateMobileDays())}

      <div className='calendar-notice red'>
        <p className='notice-text'>결제 취소는 <span className='highlight'>납부일 전날 23:00</span>까지만 가능해요</p>
      </div>
    </div>
  )
}
