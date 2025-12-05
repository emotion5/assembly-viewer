// 조립 시퀀스 처리 엔진
// Kitchen Builder의 geometryHelpers.ts 로직 재사용

import type { Product, Part, Position3D } from '../types/product';

/**
 * 렌더링용 부품 데이터
 * - 원본 Part + 애니메이션용 startOffset
 */
export interface RenderablePart {
  part: Part;
  position: Position3D;
  startOffset?: Position3D;
}

/**
 * 조립 시퀀스에 따라 현재 단계까지 표시할 부품 필터링
 *
 * @param product 제품 데이터
 * @param currentStep 현재 단계 (1부터 시작)
 * @returns 표시할 부품 배열
 */
export function filterPartsByStep(
  product: Product,
  currentStep: number
): RenderablePart[] {
  const visibleParts: RenderablePart[] = [];

  // 0 ~ currentStep-1 까지 루프 (currentStep은 1부터 시작)
  for (let i = 0; i < currentStep; i++) {
    if (i >= product.assembly.length) break;

    const step = product.assembly[i];
    const isCurrentStep = (i === currentStep - 1);

    // 이 단계에 포함된 부품들
    step.partIds.forEach((partId: string) => {
      const part = product.parts.find(p => p.id === partId);
      if (!part) return;

      const renderablePart: RenderablePart = {
        part,
        position: part.position,
      };

      // 현재 진행 중인 단계의 부품이라면 -> startOffset 설정
      // AnimatedGroup이 이 값을 보고 "여기서부터 날아오게" 처리함
      if (isCurrentStep) {
        renderablePart.startOffset = {
          x: step.direction.x * step.distance,
          y: step.direction.y * step.distance,
          z: step.direction.z * step.distance,
        };
      }

      visibleParts.push(renderablePart);
    });
  }

  return visibleParts;
}
