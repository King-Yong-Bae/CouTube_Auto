import React from 'react'

// 레프트바 메뉴 아이템 타입 정의
export type TmenuItem = {
    name: string;
    icon: string;
    uri: string;
    component: React.ComponentType;
}

export type TabType = 'coupang' | 'youtube' // 탭 타입


// 쿠팡 파트너스 정보 타입 정의
export type CoupangPartnerInfo = {
  collectMode: 'API' | 'WEB'
  accessKey: string
  secretKey: string
  channelId: string
}

// 유튜브 계정 정보 타입 정의
export type YoutubeAccount = {
  id: string
  password: string
  channelId: string
}

