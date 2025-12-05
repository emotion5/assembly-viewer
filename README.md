# Assembly Viewer

범용 3D 조립 시각화 도구 - IKEA 스타일 조립 설명서를 3D로 시각화

## 프로젝트 개요

제품의 부품 데이터(JSON)를 입력받아 IKEA 스타일 조립 설명서를 3D로 시각화하는 범용 도구입니다.

**핵심 기능:**
- JSON 파일로 제품 데이터 제공
- 단계별 조립 시퀀스 애니메이션
- 자동 재생 기능
- 슬라이더 및 버튼으로 단계 제어
- IKEA 스타일 조립 설명 표시

## 사용 시나리오

1. **제품 설계자**: 조립 매뉴얼 제작
2. **교육자**: 기계/구조 조립 교육 자료
3. **제조업체**: 제품 조립 가이드 제공
4. **DIY 커뮤니티**: 조립 프로젝트 공유

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

### 빌드

```bash
npm run build
```

## 기술 스택

- **React 19** + **TypeScript**
- **Vite** - 빌드 도구
- **Three.js** + **@react-three/fiber** + **@react-three/drei** - 3D 렌더링
- **기본 도형 지원**: Box, Cylinder, Sphere

## 프로젝트 구조

```
assembly-viewer/
├── src/
│   ├── types/              # 타입 정의
│   ├── core/               # 핵심 로직 (조립 엔진)
│   ├── components/         # React 컴포넌트
│   ├── utils/              # 유틸리티 함수
│   └── App.tsx
├── public/
│   └── examples/           # 예제 제품 데이터
└── docs/
    └── PLAN.md             # 구현 계획서
```

## JSON 데이터 형식

```json
{
  "product": {
    "id": "simple-chair",
    "name": "간단한 의자",
    "description": "4개 다리 + 좌판 의자"
  },
  "parts": [
    {
      "id": "leg-1",
      "name": "다리 1",
      "type": "box",
      "dimensions": { "width": 50, "height": 400, "depth": 50 },
      "position": { "x": 0, "y": 0, "z": 0 },
      "color": "#8B4513"
    }
  ],
  "assembly": [
    {
      "stepNumber": 1,
      "partIds": ["leg-1", "leg-2", "leg-3", "leg-4"],
      "direction": { "x": 0, "y": -1, "z": 0 },
      "distance": 200,
      "description": "4개의 다리를 바닥에 배치합니다"
    }
  ]
}
```

## MVP 완료 기준

- [x] 프로젝트 셋업
- [x] 필요 패키지 설치
- [ ] JSON 파일에서 제품 데이터 로드
- [ ] Box 형태 부품 렌더링
- [ ] 단계별 조립 시퀀스 시각화
- [ ] 애니메이션 효과
- [ ] 단계 제어 UI

## 참고

이 프로젝트는 [Kitchen Builder](https://github.com/emotion5/kit-01)의 전개도(Exploded View) 기능을 독립적인 범용 도구로 분리한 것입니다.

## 라이선스

MIT
