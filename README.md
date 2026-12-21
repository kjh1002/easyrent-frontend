# 이지렌트(EasyRent) — Frontend

월세 납부 서비스 **이지렌트**의 사용자 웹앱입니다. React 19 · Vite 7 · React Router 7.

> **공개용 사본입니다.** 원본은 회사 비공개 레포입니다. 운영 서버 주소·도메인·식별자와 개인정보는 예시 값(`easyrent.example.com`, `203.0.113.10` 등)으로 바꿨고, 커밋 내역은 병합 커밋을 빼고 메시지 표기를 통일했습니다. 커밋 단위·날짜·작성자는 원본 그대로입니다. 열람용으로 공개하며 사용 허가(라이선스)는 없습니다.

| | |
|---|---|
| 구성 | [Backend](https://github.com/kjh1002/easyrent-backend) · [Frontend](https://github.com/kjh1002/easyrent-frontend) · [Admin](https://github.com/kjh1002/easyrent-admin) |
| 개발 | 2명(커밋 기준) — ohige01 161개 중 87개(화면 구현 대부분), kjh1002 67개 |

## 맡은 일

- 초기 코드 이식과 단일 브랜드 정리
- 초기 로딩 개선: 라우트 코드 분할과 벤더 청크 분리, base64 래스터 SVG 9개를 WebP로 변환(6.2MB → 342KB)
- 배포 워크플로: 원자적 릴리스와 실패 시 자동 복귀, 배포 SSH 서버 신원 검증, PR 빌드 게이트
- 결제·선정산·탈퇴 안내 등 백엔드 변경에 맞춘 화면 수정, 의존성 보안 패치

---

# Frontend