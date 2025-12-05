// JSON 파일에서 제품 데이터 로드

import type { Product, Part } from '../types/product';
import { resolveComponentRef, mergeWithOverrides } from './componentResolver';

/**
 * JSON 파일에서 제품 데이터 로드 (컴포넌트 참조 resolve)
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

  // 컴포넌트 참조 resolve
  const resolvedParts = await Promise.all(
    data.parts.map(async (part: Part) => {
      if (part.componentRef) {
        // 컴포넌트 참조를 실제 정의로 변환
        const componentDef = await resolveComponentRef(part.componentRef);
        const merged = mergeWithOverrides(componentDef, part.overrides);

        return {
          id: part.id,
          name: part.name,
          type: merged.type,
          dimensions: merged.dimensions,
          position: part.position,
          color: merged.color,
          metadata: part.metadata,
        } as Part;
      }

      // componentRef 없으면 그대로 사용
      return part;
    })
  );

  return {
    ...data,
    parts: resolvedParts,
  } as Product;
}
