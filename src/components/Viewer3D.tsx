// 메인 3D 뷰어 컴포넌트

import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { filterPartsByStep } from '../core/assemblyEngine';
import { AnimatedGroup } from './AnimatedGroup';
import { PartRenderer } from './PartRenderer';
import { StepControl } from './StepControl';
import type { Product } from '../types/product';

interface Viewer3DProps {
  product: Product;
  step: number;
  onStepChange: (step: number) => void;
}

export const Viewer3D = ({ product, step, onStepChange }: Viewer3DProps) => {
  // 현재 단계의 부품 필터링
  const visibleParts = useMemo(() => {
    return filterPartsByStep(product, step);
  }, [product, step]);

  // 현재 단계의 설명
  const currentDescription = product.assembly[step - 1]?.description;

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <Canvas
        camera={{ position: [800, 600, 800], fov: 30, near: 1, far: 100000 }}
        style={{ background: '#f0f0f0' }}
      >
        {/* 조명 */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />

        {/* 좌표축 표시 */}
        <axesHelper args={[500]} />

        {/* 부품 렌더링 */}
        {visibleParts.map((partData) => (
          <AnimatedGroup
            key={partData.part.id}
            targetPosition={partData.position}
            startOffset={partData.startOffset}
          >
            <PartRenderer part={partData.part} position={{ x: 0, y: 0, z: 0 }} />
          </AnimatedGroup>
        ))}

        {/* 카메라 컨트롤 */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={100}
          maxDistance={5000}
        />
      </Canvas>

      {/* 단계 제어 UI */}
      <StepControl
        step={step}
        maxStep={product.assembly.length}
        onStepChange={onStepChange}
        description={currentDescription}
      />
    </div>
  );
};
