// 조립 단계 제어 UI
// Kitchen Builder의 ExplodedStepControl.tsx에서 복사 및 수정 (Zustand 제거)

import { useState, useEffect } from 'react';
import styles from './StepControl.module.css';

interface StepControlProps {
  step: number;
  maxStep: number;
  onStepChange: (step: number) => void;
  description?: string;
}

export const StepControl = ({ step, maxStep, onStepChange, description }: StepControlProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const minStep = 1;

  // 자동 재생 로직 (타이머)
  useEffect(() => {
    let intervalId: number;

    if (isPlaying) {
      intervalId = window.setInterval(() => {
        // step 값을 직접 참조 (클로저 이슈 해결)
        if (step < maxStep) {
          onStepChange(step + 1);
        }
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying, step, maxStep, onStepChange]);

  // 자동 재생 종료 감지
  useEffect(() => {
    if (isPlaying && step >= maxStep) {
      setIsPlaying(false);
    }
  }, [step, maxStep, isPlaying]);

  const handlePrev = () => {
    setIsPlaying(false);
    if (step > minStep) {
      onStepChange(step - 1);
    }
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (step < maxStep) {
      onStepChange(step + 1);
    }
  };

  const handleFirstStep = () => {
    setIsPlaying(false);
    onStepChange(minStep);
  };

  const handleFullyAssembled = () => {
    setIsPlaying(false);
    onStepChange(maxStep);
  };

  const handlePlayPause = () => {
    if (!isPlaying && step >= maxStep) {
      onStepChange(minStep);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className={styles.controlContainer}>
      {/* 단계 정보 헤더 */}
      <div className={styles.stepHeader}>
        <span className={styles.stepNumber}>Step {step}</span>
        <span className={styles.stepDescription}>{description || '조립 단계'}</span>
      </div>

      {/* 슬라이더 섹션 */}
      <div className={styles.sliderSection}>
        <span className={styles.sliderLabel}>조립 단계</span>
        <input
          type="range"
          min={minStep}
          max={maxStep}
          step="1"
          value={step}
          onChange={(e) => {
            setIsPlaying(false);
            onStepChange(Number(e.target.value));
          }}
          className={styles.slider}
        />
        <span className={styles.stepValue}>{step} / {maxStep}</span>
      </div>

      {/* 버튼 그룹 */}
      <div className={styles.buttonGroup}>
        <button
          className={styles.controlButton}
          onClick={handleFirstStep}
          disabled={step <= minStep}
        >
          처음으로
        </button>
        <button
          className={styles.controlButton}
          onClick={handlePrev}
          disabled={step <= minStep}
        >
          ← 이전
        </button>

        {/* 재생 버튼 */}
        <button
          className={`${styles.controlButton} ${isPlaying ? styles.active : ''}`}
          onClick={handlePlayPause}
          style={{ minWidth: '80px' }}
        >
          {isPlaying ? '⏸ 일시정지' : '▶ 자동 재생'}
        </button>

        <button
          className={styles.controlButton}
          onClick={handleNext}
          disabled={step >= maxStep}
        >
          다음 →
        </button>
        <button
          className={styles.controlButton}
          onClick={handleFullyAssembled}
          disabled={step >= maxStep}
        >
          완전 조립
        </button>
      </div>
    </div>
  );
};
