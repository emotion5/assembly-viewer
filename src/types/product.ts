// 제품 및 부품 타입 정의

import type { AssemblyStep } from './assembly';

export interface Product {
  product: ProductInfo;
  parts: Part[];
  assembly: AssemblyStep[];
}

export interface ProductInfo {
  id: string;
  name: string;
  description?: string;
}

export interface Part {
  id: string;
  name: string;

  // 컴포넌트 참조 OR 직접 정의 (둘 중 하나만 사용)
  componentRef?: string;  // 예: "legs.standard-40"

  // 직접 정의 (componentRef 없을 때만)
  type?: 'box' | 'cylinder' | 'sphere';
  dimensions?: Dimensions;
  color?: string;

  // 공통 속성
  position: Position3D;

  // 컴포넌트 오버라이드 (componentRef 사용 시)
  overrides?: Partial<{
    dimensions: Dimensions;
    color: string;
  }>;

  // 추가 정보
  metadata?: {
    isCustom?: boolean;
    [key: string]: any;
  };
}

export interface Dimensions {
  width?: number;
  height?: number;
  depth?: number;
  radius?: number;  // cylinder, sphere용
}

export interface Position3D {
  x: number;
  y: number;
  z: number;
}
