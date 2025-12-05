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
  type: 'box' | 'cylinder' | 'sphere';
  dimensions: Dimensions;
  position: Position3D;
  color?: string;
}

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Position3D {
  x: number;
  y: number;
  z: number;
}
