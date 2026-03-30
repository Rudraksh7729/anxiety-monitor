// Enhanced Breathing Exercise with Proper Cleanup and useRef
import { useState, useEffect, useRef } from 'react';

function BreathingExercise({ onComplete, onClose }) {
  const [breathingPhase, setBreathingPhase] = useState('inhale');
  const [counter, setCounter] = useState(4);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCounter(prev => {
        if (prev > 1) return prev - 1;
        return 4;
      });

      setBreathingPhase(prevPhase => {
        if (prevPhase === 'inhale') return 'hold';
        if (prevPhase === 'hold') return 'exhale';
        return 'inhale';
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [intervalRef]);

  const getBreathingText = () => {
    switch (breathingPhase) {
      case 'inhale': return `Inhale in ${counter}`;
      case 'hold': return `Hold for ${counter}`;
      case 'exhale': return `Exhale in ${counter}`;
      default: return 'Breathe';
    }
  };

  const getCircleSize = () => {
    switch (breathingPhase) {
      case 'inhale': return 200;
      case 'hold': return 160;
      case 'exhale': return 100;
      default: return 130;
    }
  };

  const getCircleColor = () => {
    switch (breathingPhase) {
      case 'inhale': return '#10b981';
      case 'hold': return '#f59e0b';
      case 'exhale': return '#ef4444';
      default: return '#6366f1';
    }
  };

  const handleComplete = () => {
    // Clear interval properly
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    // Reset states
    setBreathingPhase('inhale');
    setCounter(4);
    // Call completion handler
    onComplete();
    // Close modal
    onClose();
  };

  return (
    <div className="breathing-overlay-modern">
      <div className="breathing-modal-modern">
        <button className="close-exercise-btn" onClick={handleClose}>✕</button>
        <div className="breathing-header">
          <h2>🌬️ Breathing Exercise</h2>
          <p>Follow the circle and relax your mind</p>
        </div>
        <div className="breathing-circle-container">
          <div
            className="breathing-circle-anim-modern"
            style={{
              width: `${getCircleSize()}px`,
              height: `${getCircleSize()}px`,
              backgroundColor: getCircleColor()
            }}
          >
            <div className="breathing-text-modern">{getBreathingText()}</div>
          </div>
        </div>
        <div className="breathing-info">
          <div className="info-card">
            <span className="info-icon-modern">💚</span>
            <span>Inhale</span>
          </div>
          <div className="info-card">
            <span className="info-icon-modern">💛</span>
            <span>Hold</span>
          </div>
          <div className="info-card">
            <span className="info-icon-modern">❤️</span>
            <span>Exhale</span>
          </div>
        </div>
        <button className="complete-btn-modern" onClick={handleComplete}>
          ✅ Complete Exercise
        </button>
      </div>
    </div>
  );
}