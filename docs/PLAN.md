# Assembly Viewer 구현 계획서

> Kitchen Builder의 전개도 기능을 범용 3D 조립 시각화 도구로 분리

## MVP 구현 계획 (13시간, 2-3일)

### Day 1: 기본 구조 및 타입 정의 (4시간)

#### 1.1 프로젝트 구조 생성 ✅

```bash
assembly-viewer/
├── src/
│   ├── types/
│   ├── core/
│   ├── components/
│   ├── utils/
│   └── App.tsx
├── public/examples/
└── docs/
```

#### 1.2 타입 정의

**파일: `src/types/product.ts`**
- Product, Part, Dimensions, Position3D 타입
- 기본 도형 타입: 'box' | 'cylinder' | 'sphere'

**파일: `src/types/assembly.ts`** (Kitchen Builder 재사용)
- AssemblyStep, Vector3 타입
- Kitchen Builder의 `src/kitchen/assembly/types.ts`에서 복사

**파일: `src/types/exploded.ts`** (Kitchen Builder 재사용)
- ExplodedGeometry 타입
- Kitchen Builder의 `src/kitchen/exploded-view/types.ts`에서 복사 및 수정

#### 1.3 Kitchen Builder 코드 복사

복사할 파일들:
```
Kitchen Builder → Assembly Viewer
────────────────────────────────
src/kitchen/exploded-view/explosionCalculator.ts
  → src/core/explosionCalculator.ts

src/kitchen/exploded-view/components/AnimatedGroup.tsx
  → src/components/AnimatedGroup.tsx

src/kitchen/exploded-view/components/ExplodedStepControl.tsx
  → src/components/StepControl.tsx

src/kitchen/exploded-view/components/ExplodedStepControl.module.css
  → src/components/StepControl.module.css
```

**수정사항:**
- Zustand store 참조 제거 → useState로 대체
- PlacedCabinet → Product 타입으로 변경
- ComponentGeometry → PartGeometry로 변경

---

### Day 2: 3D 뷰어 및 부품 렌더러 (6시간)

#### 2.1 PartRenderer 구현

**파일: `src/components/PartRenderer.tsx`**

```typescript
interface PartRendererProps {
  part: Part;
  position: Position3D;
}

// Box 도형 렌더링
// - meshStandardMaterial로 색상 적용
// - EdgesGeometry로 외곽선 표시
```

#### 2.2 AssemblyEngine 구현

**파일: `src/core/assemblyEngine.ts`**

```typescript
// filterPartsByStep 함수
// - Kitchen Builder의 filterByAssemblySequence 로직 재사용
// - 현재 단계까지의 부품 필터링
// - startOffset 계산 (애니메이션용)
```

#### 2.3 Viewer3D 구현

**파일: `src/components/Viewer3D.tsx`**

```typescript
// 메인 3D 뷰어 컴포넌트
// - Canvas (react-three/fiber)
// - OrbitControls
// - 조명 설정
// - AssemblyEngine으로 부품 필터링
// - AnimatedGroup으로 부품 래핑
// - StepControl 통합
```

---

### Day 3: JSON 로더 및 예제 (3시간)

#### 3.1 JSON Loader

**파일: `src/utils/jsonLoader.ts`**

```typescript
export async function loadProductFromJSON(url: string): Promise<Product>
// - fetch API 사용
// - 간단한 유효성 검사
```

#### 3.2 App.tsx 구현

```typescript
// 제품 로드 및 Viewer3D 렌더링
// - Loading 상태 표시
// - Error 핸들링
```

#### 3.3 예제 데이터 작성

**파일: `public/examples/simple-chair.json`**

```json
{
  "product": {
    "id": "simple-chair",
    "name": "간단한 의자",
    "description": "4개 다리 + 좌판"
  },
  "parts": [
    // 4개 다리 (box)
    // 1개 좌판 (box)
  ],
  "assembly": [
    // Step 1: 다리 4개 조립
    // Step 2: 좌판 조립
  ]
}
```

---

## Kitchen Builder에서 재사용하는 코드

### 1. 그대로 복사 가능 (수정 최소)

**AnimatedGroup.tsx**
- react-spring 기반 애니메이션
- startOffset → targetPosition 이동
- 그대로 사용 가능

**explosionCalculator.ts**
- explosion offset 계산 로직
- 그대로 사용 가능

### 2. 수정 필요

**StepControl.tsx**
- Zustand → useState로 변경
- explodedCabinetId 제거
- assemblySequences 참조 제거 → Product에서 직접 읽기

**geometryHelpers.ts → assemblyEngine.ts**
- filterByAssemblySequence 함수 재사용
- componentPaths → partIds로 변경
- cabinetId → productId로 변경

---

## 데이터 흐름

```
JSON 파일
  ↓ (jsonLoader)
Product 객체
  ↓ (assemblyEngine)
현재 단계의 Part[] + startOffset
  ↓ (Viewer3D)
AnimatedGroup[] (애니메이션)
  ↓
PartRenderer (3D 렌더링)
```

---

## 테스트 시나리오

### simple-chair 예제

1. 앱 실행
2. 자동으로 `/examples/simple-chair.json` 로드
3. **Step 1**: "4개의 다리를 바닥에 배치합니다"
   - 4개 다리가 아래에서 날아와 조립
4. "다음" 버튼 클릭
5. **Step 2**: "좌판을 다리 위에 올립니다"
   - 좌판이 위에서 날아와 조립
6. "자동 재생" 버튼 클릭
   - Step 1부터 자동으로 재생 (1초 간격)

---

## 구현 우선순위

### Must Have (MVP)
1. ✅ 프로젝트 셋업
2. ✅ 패키지 설치
3. ⬜ 타입 정의
4. ⬜ Kitchen Builder 코드 복사 및 수정
5. ⬜ PartRenderer 구현
6. ⬜ AssemblyEngine 구현
7. ⬜ Viewer3D 구현
8. ⬜ JSON Loader 구현
9. ⬜ simple-chair.json 예제
10. ⬜ App.tsx 통합

### Should Have (Phase 2)
- 파일 드래그앤드롭 업로드
- Cylinder, Sphere 부품 지원
- 에러 검증 및 피드백

### Could Have (미래)
- GLB/GLTF 커스텀 모델 지원
- 다중 제품 라이브러리
- PDF 내보내기

---

## 핵심 차이점: Kitchen Builder vs Assembly Viewer

| 항목 | Kitchen Builder | Assembly Viewer |
|------|----------------|-----------------|
| 데이터 입력 | UI에서 가구 선택/배치 | JSON 파일 |
| 부품 타입 | Panel, Shelf, Door 등 | Box, Cylinder, Sphere |
| 렌더링 | geometryCalculator 기반 | 직접 도형 렌더링 |
| 조립 시퀀스 | cabinetDefinitions | JSON assembly |
| 상태 관리 | Zustand | useState |
| 복잡도 | 높음 (주방 전용) | 낮음 (범용) |

---

## 다음 단계

1. 타입 정의 작성
2. Kitchen Builder 코드 복사
3. PartRenderer 구현
4. Viewer3D 통합
5. 예제 데이터 작성
6. 테스트 및 디버깅

---

## 참고 링크

- [Kitchen Builder 전개도 PRD](../../kit01/docs/prd/전개도.md)
- [Kitchen Builder 저장소](https://github.com/emotion5/kit-01)
- [React Three Fiber 문서](https://docs.pmnd.rs/react-three-fiber/)
