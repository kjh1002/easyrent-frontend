import { useEffect, useState } from 'react'

import arrowGray from '@img/home/chevron-right-gray.svg'

import ListPolicySkeleton from './ListPolicySkeleton'

import '../../styles/policy/ListPolicy.css'
import { Link } from 'react-router-dom'
import { getPolicyList } from '../../js/apis/counsel/policy'

export default function ListPolicy() {
  // null = 불러오는 중, [] = 약관 없음
  const [policyGroups, setPolicyGroups] = useState(null);

  // 카테고리 코드를 한글 이름으로 매핑
  const getCategoryName = (category) => {
    const categoryMap = {
      'REQUIRED': '필수 약관',
      'OPTIONAL': '선택 약관',
      'POLICY': '정책 정보'
    };
    return categoryMap[category] || category;
  };

  // 약관 코드별 설명 매핑
  const getDescription = (code) => {
    const descriptionMap = {
      'SERVICE': '서비스 이용에 대한 기본 약관',
      'PRIVACY': '개인정보 수집 및 이용 안내',
      'ELECTRONIC_FINANCE': '전자금융 서비스 이용 안내',
      'MARKETING': '이벤트 및 혜택 정보 수신',
      'LOCATION': '위치 정보 수집 및 이용',
      'REFUND_POLICY': '결제 취소 및 환불 안내',
      'POINT_POLICY': '포인트 적립 및 사용 규칙',
      'COUPON_POLICY': '쿠폰 발급 및 사용 규칙'
    };
    return descriptionMap[code] || '';
  };

  useEffect(() => {
    let cancelled = false
    const fetchPolicyList = async () => {
      let data = []
      try {
        data = await getPolicyList(); // 이미 그룹화된 데이터
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[ListPolicy] 약관 목록 조회 실패:', error)
      }
      if (cancelled) return
      setPolicyGroups(data ?? []);
    };
    fetchPolicyList();
    return () => { cancelled = true }
  }, []);

  if (policyGroups === null) return <ListPolicySkeleton />

  return (
    <div className='policy-listPolicy'>
      {policyGroups.map((group) => (
        <div className='listPolicy-container' key={group.category}>
          <p className='container-title'>{getCategoryName(group.category)}</p>
          <div className='container-policy'>
            {group.items.map((item) => (
              <Link className='policy-container' to={`./detail/${item.code}`} key={item.code}>
                <div className='container-text'>
                  <p className='text-title'>{item.title}</p>
                  <p className='text-description'>{getDescription(item.code)}</p>
                </div>
                <img className='container-icon' src={arrowGray} alt="" />
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
