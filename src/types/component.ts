// 컴포넌트 라이브러리 타입 정의

export interface ComponentLibrary {
  version: string;
  components: {
    [category: string]: {  // legs, panels 등
      [id: string]: ComponentDefinition;
    };
  };
}

export interface ComponentDefinition {
  type: 'box' | 'cylinder' | 'sphere';
  dimensions: {
    width?: number;
    height?: number;
    depth?: number;
    radius?: number;
  };
  color?: string;
}
