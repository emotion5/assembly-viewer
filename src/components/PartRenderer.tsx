// 부품 렌더러 컴포넌트
// 기본 도형 (Box, Cylinder, Sphere) 렌더링

import { Edges } from '@react-three/drei';
import type { Part, Position3D } from '../types/product';

interface PartRendererProps {
  part: Part;
  position: Position3D;
}

export const PartRenderer = ({ part, position }: PartRendererProps) => {
  const { dimensions, color } = part;

  // dimensions가 없으면 렌더링하지 않음
  if (!dimensions) {
    console.warn(`Part ${part.id} has no dimensions`);
    return null;
  }

  switch (part.type) {
    case 'box': {
      const width = dimensions.width ?? 100;
      const height = dimensions.height ?? 100;
      const depth = dimensions.depth ?? 100;
      return (
        <mesh position={[position.x + width / 2, position.y + height / 2, position.z + depth / 2]}>
          <boxGeometry args={[width, height, depth]} />
          <meshStandardMaterial color={color || '#888888'} />
          <Edges color="#000000" />
        </mesh>
      );
    }

    case 'cylinder': {
      const radius = dimensions.radius ?? (dimensions.width ? dimensions.width / 2 : 50);
      const height = dimensions.height ?? 100;
      return (
        <mesh
          position={[position.x, position.y + height / 2, position.z]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[radius, radius, height, 32]} />
          <meshStandardMaterial color={color || '#888888'} />
          <Edges color="#000000" />
        </mesh>
      );
    }

    case 'sphere': {
      const radius = dimensions.radius ?? (dimensions.width ? dimensions.width / 2 : 50);
      return (
        <mesh position={[position.x, position.y, position.z]}>
          <sphereGeometry args={[radius, 32, 32]} />
          <meshStandardMaterial color={color || '#888888'} />
          <Edges color="#000000" />
        </mesh>
      );
    }

    default:
      return null;
  }
};
