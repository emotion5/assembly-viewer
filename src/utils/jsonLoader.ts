// JSON 파일에서 제품 데이터 로드

import type { Product } from '../types/product';

/**
 * JSON 파일에서 제품 데이터 로드
 * @param url JSON 파일 경로
 * @returns Product 객체
 */
export async function loadProductFromJSON(url: string): Promise<Product> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to load product: ${response.statusText}`);
  }

  const data = await response.json();

  // 간단한 유효성 검사
  if (!data.product || !data.parts || !data.assembly) {
    throw new Error('Invalid product JSON format. Required fields: product, parts, assembly');
  }

  return data as Product;
}
