import imgBannerBg from '@img/home/banner-bg.svg'
import imgBannerBgWide from '@img/home/banner-bg-wide.svg'
import imgBannerBgDarker from '@img/home/banner-bg-darker.svg'
import imgBannerBgWideDarker from '@img/home/banner-bg-wide-darker.svg'
import imgBannerBgGray from '@img/home/banner-bg-gray.svg'
import imgBannerBgWideGray from '@img/home/banner-bg-wide-gray.svg'
import imgBannerBgWhite from '@img/home/banner-bg-white.svg'
import imgBannerBgWideWhite from '@img/home/banner-bg-wide-white.svg'
import imgHouseIcon from '@img/home/house-icon.svg'
import imgStoreIcon from '@img/home/building-icon.svg'
import imgHouseIconBlue from '@img/home/house-icon-blue.svg'
import imgStoreIconBlue from '@img/home/building-icon-blue.svg'
import { Link, useNavigate } from 'react-router-dom'
import { formatFeePercent } from '../../js/funtions/format/currency'
import { truncateMiddle } from '../../js/funtions/format/address'
import { useAddressMaxLength } from '../../js/hooks/useAddressMaxLength'

// 계약 상태별 배너 스타일 매핑
const BANNER_STATUS_STYLE = {
  // 다단계 폼 임시저장 (DraftRent) 합성 entry — Contract row 아직 없음. 폼 재진입 동작.
  FORM_DRAFT: {
    infoBgColor: 'var(--color-gray-650)',
    infoBg: imgBannerBgGray,
    infoBgWide: imgBannerBgWideGray,
    labelIconHouse: imgHouseIcon,
    labelIconStore: imgStoreIcon,
    labelTextColor: 'var(--color-white)',
    badgeText: '작성중',
    badgeTextColor: 'var(--color-white)',
    badgeDotColor: 'var(--color-warning)',
    titleInfoText: '월세 정보 미등록',
    titleInfoColor: 'var(--color-white)',
    titleTextColor: 'var(--color-white)',
    infoLabel: '작성 진행중',
    buttonText: '이어서 작성',
    buttonBgColor: 'var(--color-gray-650)',
    borderColor: 'var(--color-gray-650)',
    buttonLink: () => '/pay/contract',
  },
  // Contract.status=DRAFT — 제출 후 AI 분석 단계. 버튼 클릭 시 토스트만 표시(navigate 안 함).
  DRAFT: {
    infoBgColor: 'var(--color-gray-650)',
    infoBg: imgBannerBgGray,
    infoBgWide: imgBannerBgWideGray,
    labelIconHouse: imgHouseIcon,
    labelIconStore: imgStoreIcon,
    labelTextColor: 'var(--color-white)',
    badgeText: '분석중',
    badgeTextColor: 'var(--color-white)',
    badgeDotColor: 'var(--color-warning)',
    titleInfoText: '월세 정보 미등록',
    titleInfoColor: 'var(--color-white)',
    titleTextColor: 'var(--color-white)',
    infoLabel: 'AI 분석 진행중',
    buttonText: '분석 중',
    buttonBgColor: 'var(--color-gray-650)',
    borderColor: 'var(--color-gray-650)',
    buttonLink: null,
  },
  REGISTERED: {
    infoBgColor: 'var(--color-primary)',
    infoBg: imgBannerBg,
    infoBgWide: imgBannerBgWide,
    labelIconHouse: imgHouseIcon,
    labelIconStore: imgStoreIcon,
    labelTextColor: 'var(--color-white)',
    badgeText: '미결제',
    badgeTextColor: 'var(--color-white)',
    badgeDotColor: 'var(--color-error)',
    titleInfoText: '월세 금액',
    titleInfoColor: 'var(--color-white)',
    titleTextColor: 'var(--color-white)',
    infoLabel: '월세 납부 예상일',
    buttonText: '결제하기',
    buttonBgColor: 'var(--color-primary)',
    borderColor: 'var(--color-primary)',
    buttonLink: ({ addressId }) => `/pay/proceed/${addressId}`,
  },
  REVIEW_PENDING: {
    infoBgColor: 'var(--color-primary-lighter)',
    infoBg: imgBannerBgWhite,
    infoBgWide: imgBannerBgWideWhite,
    labelIconHouse: imgHouseIconBlue,
    labelIconStore: imgStoreIconBlue,
    labelTextColor: 'var(--color-primary)',
    badgeText: '검수 대기',
    badgeTextColor: 'var(--color-primary)',
    badgeDotColor: 'var(--color-primary)',
    titleInfoText: '검수 대기 금액',
    titleInfoColor: 'var(--color-primary)',
    titleTextColor: 'var(--color-primary)',
    infoLabel: '월세 납부 예상일',
    buttonText: '상세보기',
    buttonBgColor: 'var(--color-primary)',
    borderColor: 'var(--color-primary-lighter)',
    buttonLink: ({ addressId }) => `/pay/contract/detail/${addressId}`,
  },
  CANCELLED: {
    infoBgColor: 'var(--color-gray-650)',
    infoBg: imgBannerBgGray,
    infoBgWide: imgBannerBgWideGray,
    labelIconHouse: imgHouseIcon,
    labelIconStore: imgStoreIcon,
    labelTextColor: 'var(--color-white)',
    badgeText: '반려',
    badgeTextColor: 'var(--color-white)',
    badgeDotColor: 'var(--color-error)',
    titleInfoText: '검수 반려 금액',
    titleInfoColor: 'var(--color-white)',
    titleTextColor: 'var(--color-white)',
    infoLabel: '월세 납부 예상일',
    buttonText: '반려 사유 보기',
    buttonBgColor: 'var(--color-gray-650)',
    borderColor: 'var(--color-gray-650)',
    buttonLink: ({ addressId }) => `/pay/contract/detail/${addressId}`,
  },
  SCHEDULED: {
    infoBgColor: 'var(--color-primary)',
    infoBg: imgBannerBg,
    infoBgWide: imgBannerBgWide,
    labelIconHouse: imgHouseIcon,
    labelIconStore: imgStoreIcon,
    labelTextColor: 'var(--color-white)',
    badgeText: '송금 대기',
    badgeTextColor: 'var(--color-white)',
    badgeDotColor: 'var(--color-success-bright)',
    titleInfoText: '송금 예정 금액',
    titleInfoColor: 'var(--color-white)',
    titleTextColor: 'var(--color-white)',
    infoLabel: '월세 납부 예상일',
    buttonText: '상세보기',
    buttonBgColor: 'var(--color-primary)',
    borderColor: 'var(--color-primary)',
    buttonLink: ({ paymentId }) => `/my/pay/history/${paymentId}`,
  },
  TRANSFERRING: {
    infoBgColor: 'var(--color-primary)',
    infoBg: imgBannerBg,
    infoBgWide: imgBannerBgWide,
    labelIconHouse: imgHouseIcon,
    labelIconStore: imgStoreIcon,
    labelTextColor: 'var(--color-white)',
    badgeText: '송금중',
    badgeTextColor: 'var(--color-white)',
    badgeDotColor: 'var(--color-warning)',
    titleInfoText: '송금 예정 금액',
    titleInfoColor: 'var(--color-white)',
    titleTextColor: 'var(--color-white)',
    infoLabel: '월세 납부일',
    buttonText: '상세보기',
    buttonBgColor: 'var(--color-primary)',
    borderColor: 'var(--color-primary)',
    buttonLink: ({ paymentId }) => `/my/pay/history/${paymentId}`,
  },
  TRANSFER_FAILED: {
    infoBgColor: 'var(--color-gray-650)',
    infoBg: imgBannerBgGray,
    infoBgWide: imgBannerBgWideGray,
    labelIconHouse: imgHouseIcon,
    labelIconStore: imgStoreIcon,
    labelTextColor: 'var(--color-white)',
    badgeText: '송금 실패',
    badgeTextColor: 'var(--color-white)',
    badgeDotColor: 'var(--color-error)',
    titleInfoText: '송금 실패 금액',
    titleInfoColor: 'var(--color-white)',
    titleTextColor: 'var(--color-white)',
    infoLabel: '임대인 계좌를 확인해 주세요',
    buttonText: '계좌 수정하기',
    buttonBgColor: 'var(--color-gray-650)',
    borderColor: 'var(--color-gray-650)',
    buttonLink: ({ addressId }) => `/pay/contract/detail/${addressId}`,
  },
  PAID: {
    infoBgColor: 'var(--color-primary-darker)',
    infoBg: imgBannerBgDarker,
    infoBgWide: imgBannerBgWideDarker,
    labelIconHouse: imgHouseIcon,
    labelIconStore: imgStoreIcon,
    labelTextColor: 'var(--color-white)',
    badgeText: '납부 완료',
    badgeTextColor: 'var(--color-white)',
    badgeDotColor: 'var(--color-success-bright)',
    titleInfoText: '송금 완료 금액',
    titleInfoColor: 'var(--color-white)',
    titleTextColor: 'var(--color-white)',
    infoLabel: '납부 완료일',
    buttonText: '상세보기',
    buttonBgColor: 'var(--color-primary-darker)',
    borderColor: 'var(--color-primary-darker)',
    buttonLink: ({ paymentId }) => `/my/pay/history/${paymentId}`,
  },
}

// 송금 실패 후 아직 결제를 취소하지 않은 건 — 계좌 수정보다 결제 취소가 먼저
BANNER_STATUS_STYLE.TRANSFER_FAILED_UNCANCELLED = {
  ...BANNER_STATUS_STYLE.TRANSFER_FAILED,
  infoLabel: '결제를 먼저 취소해 주세요',
  buttonText: '결제 취소하기',
  buttonLink: ({ paymentId }) => `/my/pay/history/${paymentId}`,
}

const BANNER_STATUS_FALLBACK = BANNER_STATUS_STYLE.DRAFT

export default function Banner({ addressId, paymentId, address, amount, nextPayDate, paymentDateLabel, category, isRecurring = false, feeRate, status, onShowToast }) {
  const navigate = useNavigate()
  const maxLength = useAddressMaxLength()
  const style = BANNER_STATUS_STYLE[status] ?? BANNER_STATUS_FALLBACK

  // DRAFT/FORM_DRAFT 상태에서는 데이터가 비어있을 수 있어 fallback 처리
  const isDraft = status === 'DRAFT' || status === 'FORM_DRAFT'

  const handleButtonClick = () => {
    if (!style.buttonLink) {
      // navigate 비활성 상태 (DRAFT 분석 중) — 토스트로 안내
      onShowToast?.('AI가 계약서를 분석 중이에요. 잠시만 기다려주세요.')
      return
    }
    navigate(style.buttonLink({ addressId, paymentId }), { state: { from: 'home' } })
  }
  const addressDisplay = address
    ? truncateMiddle(address, maxLength)
    : (isDraft ? '-' : '')
  const amountDisplay = amount || (isDraft ? '-' : '')
  const nextPayDateDisplay = nextPayDate || (isDraft ? '미정' : '')

  return (
    <div className='home-banner'>
      <div
        className='banner-info'
        style={{ borderColor: style.borderColor, backgroundColor: style.infoBgColor }}
      >
        <picture className='info-bg'>
          <source srcSet={style.infoBgWide || imgBannerBgWide} media='(min-width: 690px)' />
          <img src={style.infoBg || imgBannerBg} alt='' />
        </picture>
        <div className='info-content'>
          <div className='content-top'>
            <div className='top-label'>
              <img
                src={category === 'store'
                  ? (style.labelIconStore || imgStoreIcon)
                  : (style.labelIconHouse || imgHouseIcon)}
                alt=''
                className={`label-icon${category === 'store' ? ' is-store' : ''}`}
              />
              <span className='label-text' style={{ color: style.labelTextColor }}>
                {addressDisplay}
              </span>
            </div>
            <div className={`top-badge${status === 'REVIEW_PENDING' ? ' is-review-pending' : ''}`}>
              <span className='badge-text' style={{ color: style.badgeTextColor }}>{style.badgeText}</span>
              <div
                className={`badge-dot${status === 'SCHEDULED' ? ' is-blinking' : ''}`}
                style={{ backgroundColor: style.badgeDotColor }}
              />
            </div>
          </div>
          <div className='content-main banner'>
            <div className='main-title'>
              <p className='title-info' style={{ color: style.titleInfoColor }}>{style.titleInfoText}</p>
              <p className='title-text' style={{ color: style.titleTextColor }}>{amountDisplay}</p>
            </div>
          </div>
        </div>
      </div>

      <div
        className='banner-firstPayment'
        style={{ borderColor: style.borderColor }}
      >
        <div className='firstPayment-info'>
          <p className='info-label'>{style.infoLabel}</p>
          <p className='info-value'>{nextPayDateDisplay}</p>
        </div>
        <button
          className='firstPayment-button'
          style={{ backgroundColor: style.buttonBgColor }}
          onClick={handleButtonClick}
        >
          <span className='button-text'>{style.buttonText}</span>
        </button>
      </div>
    </div>
  )
}
