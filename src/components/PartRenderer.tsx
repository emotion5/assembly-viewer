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

  switch (part.type) {
    case 'box':
      return (
        <mesh position={[position.x + dimensions.width / 2, position.y + dimensions.height / 2, position.z + dimensions.depth / 2]}>
          <boxGeometry args={[dimensions.width, dimensions.height, dimensions.depth]} />
          <meshStandardMaterial color={color || '#888888'} />
          <Edges color="#000000" />
        </mesh>
      );

    case 'cylinder':
      return (
        <mesh
          position={[position.x, position.y + dimensions.height / 2, position.z]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[dimensions.width / 2, dimensions.width / 2, dimensions.height, 32]} />
          <meshStandardMaterial color={color || '#888888'} />
          <Edges color="#000000" />
        </mesh>
      );

    case 'sphere':
      return (
        <mesh position={[position.x, position.y, position.z]}>
          <sphereGeometry args={[dimensions.width / 2, 32, 32]} />
          <meshStandardMaterial color={color || '#888888'} />
          <Edges color="#000000" />
        </mesh>
      );

    default:
      return null;
  }
};
