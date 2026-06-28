// src/js/funtions/date/formatBirth.js
export function formatBirthToKorean(dateStr) {
    if (!dateStr) return '';
    const [y, m, d] = String(dateStr).split('-');
    if (!y || !m || !d) return dateStr;
    return `${y}년 ${parseInt(m, 10)}월 ${parseInt(d, 10)}일`;
  }