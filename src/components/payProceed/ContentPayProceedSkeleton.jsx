import Skeleton, { SkeletonGroup } from '../_common/Skeleton'

import '../../styles/payProceed/ContentPayProceed.css'

/**
 * 결제 진행 본문 로딩 스켈레톤.
 * ContentPayProceed 의 마크업을 그대로 따르고(제목·카드·라벨·입력창·버튼·푸터 안내는 실제),
 * 결제 정보에서 오는 값 자리만 블록. 상태에 따라 있고 없는 요소(선정산 배지·관리비 행)는 두지 않는다.
 * ContentPayProceed 가 로딩 중일 때와 라우트 청크 로딩 셸(SubPageShells) 양쪽에서 같은 컴포넌트를 쓴다.
 */
export default function ContentPayProceedSkeleton() {
  return (
    <SkeletonGroup className='payProceed-content payProceed-skeleton' label='결제 정보를 불러오는 중'>
      <div className='content-header'>
        <p className='header-title'>결제 정보를 확인해주세요</p>
        <p className='header-desciption'><Skeleton variant='text' className='skeleton-scheduleType' /></p>
      </div>

      <div className='content-infoGroup'>
        <div className='infoGroup-info'>
          <div className='info-title'>
            <p className='title-text'>수취인 정보</p>
          </div>
          <div className='info-contentGroup'>
            <div className='info-content'>
              <p className='info-name'>이름</p>
              <p className='info-value'><Skeleton variant='text' className='skeleton-name' /></p>
            </div>
            <div className='info-content'>
              <p className='info-name'>은행</p>
              <p className='info-value'><Skeleton variant='text' className='skeleton-name' /></p>
            </div>
            <div className='info-content'>
              <p className='info-name'>계좌번호</p>
              <p className='info-value'><Skeleton variant='text' className='skeleton-account' /></p>
            </div>
          </div>
        </div>

        <div className='infoGroup-info'>
          <div className='info-title'>
            <p className='title-text'>결제 일정</p>
          </div>
          <div className='info-contentGroup'>
            <div className='info-content'>
              <p className='info-name'>결제 유형</p>
              <p className='info-value'><Skeleton variant='text' className='skeleton-payType' /></p>
            </div>
            <div className='info-content'>
              <p className='info-name'>결제일</p>
              <p className='info-value'><Skeleton variant='text' className='skeleton-date' /></p>
            </div>
            <div className='info-content'>
              <p className='info-name'>송금일</p>
              <p className='info-value highlight'><Skeleton variant='text' className='skeleton-date' /></p>
            </div>
          </div>
        </div>

        <div className='infoGroup-info'>
          <div className='info-title'>
            <p className='title-text'>쿠폰</p>
          </div>
          <div className='info-buttonGroup'>
            <div className='buttonGroup-container'>
              <div className='buttonGroup-text'>
                <p className='text-title'>쿠폰</p>
              </div>
              <div className='buttonGroup-content'>
                <div className='content-inputWrap'>
                  <div className='content-input content-input--coupon is-placeholder'>
                    <Skeleton variant='text' className='skeleton-coupon' />
                  </div>
                </div>
                <button type='button' className='content-button' disabled>쿠폰 적용</button>
              </div>
            </div>

            {/* [포인트 종료 2026-10]
            <div className='buttonGroup-container'>
              <div className='buttonGroup-text'>
                <p className='text-title'>포인트</p>
                <p className='text-value'><Skeleton variant='text' className='skeleton-points' /></p>
              </div>
              <div className='buttonGroup-content'>
                <div className='content-inputWrap'>
                  <input className='content-input' type='text' inputMode='numeric' placeholder='직접 입력하기' value='' readOnly disabled />
                </div>
                <button type='button' className='content-button' disabled>전액 사용</button>
              </div>
            </div>
            */}
          </div>
        </div>

        <div className='infoGroup-info'>
          <div className='info-title'>
            <p className='title-text'>결제 금액</p>
          </div>
          <div className='info-contentGroup'>
            <div className='info-content'>
              <p className='info-name'>월세 금액</p>
              <p className='info-value'><Skeleton variant='text' className='skeleton-amount' /></p>
            </div>
            <hr className='info-divider' />
            <div className='info-content'>
              <p className='info-name'>수수료<Skeleton variant='text' className='skeleton-feeRate' /></p>
              <p className='info-value'><Skeleton variant='text' className='skeleton-fee' /></p>
            </div>
            <div className='info-badge'>
              <div className='badge-name'>수수료 합계(부가세 10% 포함)</div>
              <p className='badge-value'><Skeleton variant='text' className='skeleton-feeTotal' /></p>
            </div>
          </div>

          <div className='info-total'>
            <p className='total-name'>총 결제 금액</p>
            <p className='total-value'><Skeleton variant='text' className='skeleton-total' /></p>
          </div>
        </div>
      </div>

      <div className='content-footer'>
        <p className='footer-text'>선정산 서비스를 통해 주말·공휴일·연휴에도 당일 결제·당일 송금이 가능합니다.</p>
        <p className='footer-text'>선정산 수수료 +1.0%가 포함되며, 결제 진행 중 선정산 서비스 적용 시간이 되면, 기존 결제가 자동 취소되고 재결제가 진행됩니다.</p>
      </div>
    </SkeletonGroup>
  )
}
