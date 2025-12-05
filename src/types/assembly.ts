// 조립 시퀀스 타입 정의
// Kitchen Builder의 assembly/types.ts에서 복사 및 수정

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface AssemblyStep {
  stepNumber: number;       // 단계 번호 (1부터 시작)
  partIds: string[];        // 이 단계에 조립할 부품 ID들
  direction: Vector3;       // 조립 접근 방향 (단위 벡터 권장)
  distance: number;         // 이동 거리 (mm)
  description?: string;     // 단계 설명 (UI 표시용)
}

export type AssemblySequence = AssemblyStep[];
