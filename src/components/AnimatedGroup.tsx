// 애니메이션 그룹 컴포넌트
// Kitchen Builder의 AnimatedGroup.tsx에서 복사 (수정 없음)

import { useRef, useLayoutEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, MathUtils } from 'three';

interface AnimatedGroupProps {
  children: React.ReactNode;
  targetPosition: { x: number; y: number; z: number };
  startOffset?: { x: number; y: number; z: number };
}

export const AnimatedGroup = ({ children, targetPosition, startOffset }: AnimatedGroupProps) => {
  const groupRef = useRef<Group>(null);
  const isMounted = useRef(false);

  // 마운트 시 초기 위치 설정
  useLayoutEffect(() => {
    if (groupRef.current && startOffset && !isMounted.current) {
      // 처음 마운트될 때만 오프셋 위치에서 시작
      groupRef.current.position.set(
        targetPosition.x + startOffset.x,
        targetPosition.y + startOffset.y,
        targetPosition.z + startOffset.z
      );
      isMounted.current = true;
    }
  }, []); // 빈 의존성 배열: 마운트 시 1회만 실행

  // 프레임마다 목표 위치로 보간 (Lerp)
  useFrame((_, delta) => {
    if (!groupRef.current) return;

    // 부드러운 이동 (Damping)
    // lerp factor 0.1 ~ 0.2 정도가 적당함. delta를 곱해서 프레임레이트 독립적으로 보정
    const speed = 10 * delta; // 초당 10배 속도로 수렴

    groupRef.current.position.x = MathUtils.lerp(groupRef.current.position.x, targetPosition.x, speed);
    groupRef.current.position.y = MathUtils.lerp(groupRef.current.position.y, targetPosition.y, speed);
    groupRef.current.position.z = MathUtils.lerp(groupRef.current.position.z, targetPosition.z, speed);
  });

  return <group ref={groupRef}>{children}</group>;
};
