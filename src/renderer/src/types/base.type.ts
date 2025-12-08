import React from 'react'

// 레프트바 메뉴 아이템 타입 정의
export type TmenuItem = {
    name: string;
    icon: string;
    uri: string;
    component: React.ComponentType;
}