// 컴포넌트 라이브러리 로딩 및 참조 해석

import type { ComponentLibrary, ComponentDefinition } from '../types/component';

// 메모리 캐시
const cache = new Map<string, ComponentLibrary>();

/**
 * 컴포넌트 라이브러리 로드 (캐싱 지원)
 */
export async function loadComponentLibrary(): Promise<ComponentLibrary> {
  if (cache.has('standard')) {
    return cache.get('standard')!;
  }

  const response = await fetch('/components/standard.json');

  if (!response.ok) {
    throw new Error(`Failed to load component library: ${response.statusText}`);
  }

  const library = await response.json() as ComponentLibrary;
  cache.set('standard', library);

  return library;
}

/**
 * componentRef 파싱 및 컴포넌트 정의 추출
 * @param ref 예: "legs.standard-40"
 * @returns 컴포넌트 정의
 */
export async function resolveComponentRef(ref: string): Promise<ComponentDefinition> {
  const parts = ref.split('.');

  if (parts.length !== 2) {
    throw new Error(`Invalid componentRef format: ${ref}. Expected format: "category.id"`);
  }

  const [category, id] = parts;

  const library = await loadComponentLibrary();
  const categoryGroup = library.components[category];

  if (!categoryGroup) {
    throw new Error(`Component category not found: ${category}`);
  }

  const component = categoryGroup[id];

  if (!component) {
    throw new Error(`Component not found: ${id} in category ${category}`);
  }

  return component;
}

/**
 * 컴포넌트 정의와 오버라이드 병합
 */
export function mergeWithOverrides(
  component: ComponentDefinition,
  overrides?: Partial<ComponentDefinition>
): ComponentDefinition {
  if (!overrides) {
    return component;
  }

  return {
    ...component,
    ...overrides,
    dimensions: overrides.dimensions
      ? { ...component.dimensions, ...overrides.dimensions }
      : component.dimensions,
  };
}
