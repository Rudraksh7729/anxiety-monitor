import { useState, useEffect, useRef } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import './App.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Professional Login Screen
function LoginScreen({ onStart, onLogin }) {
  const [personId, setPersonId] = useState('');
  const [condition, setCondition] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = () => {
    if (!personId.trim()) {
      alert('Please enter your Person ID');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      onStart({ personId: personId || 'GUEST', condition: condition || 'Unknown' });
    }, 1500);
  };

  return (
    <div className="login-screen-modern">
      <div className="login-wrapper">
        <div className="login-left">
          <div className="brand-section">
            <div className="logo-animation">
              <span className="logo-heart">❤️</span>
              <div className="pulse-effect"></div>
            </div>
            <h1 className="brand-title">Anxiety Monitor</h1>
            <p className="brand-tagline">Advanced Health Monitoring System</p>
          </div>

          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <div className="feature-text">Real-time Analytics</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🤖</div>
              <div className="feature-text">AI-Powered Detection</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <div className="feature-text">Secure Data Storage</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📱</div>
              <div className="feature-text">Cross-Platform</div>
            </div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-card">
            <div className="login-header">
              <h2>Welcome Back</h2>
              <p>Enter your details to start monitoring</p>
            </div>

            <div className="form-group-modern">
              <label>
                <span className="label-icon">👤</span>
                Person ID
              </label>
              <input
                type="text"
                value={personId}
                onChange={(e) => setPersonId(e.target.value)}
                placeholder="Enter ID (e.g., P001)"
                className="modern-input"
              />
            </div>

            <div className="form-group-modern">
              <label>
                <span className="label-icon">🏥</span>
                Health Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="modern-select"
              >
                <option value="">Select Condition</option>
                <option value="Normal">Normal</option>
                <option value="Anxiety">Anxiety Disorder</option>
                <option value="Stress">Stress Management</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button
              className="start-btn-modern"
              onClick={handleStart}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Starting Session...
                </>
              ) : (
                <>
                  🚀 Start Monitoring
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>

            <div className="login-footer">
              <button className="link-btn" onClick={onLogin}>
                🔐 Already have an account? Login
              </button>
            </div>

            <div className="tech-stack">
              <span className="tech-badge">ESP8266</span>
              <span className="tech-badge">MAX30100</span>
              <span className="tech-badge">GSR</span>
              <span className="tech-badge">ML</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Circular Stress Meter
function CircularStressMeter({ stressValue }) {
  const getStressColor = () => {
    if (stressValue <= 33) return '#10b981'; // Emerald green
    if (stressValue <= 66) return '#f59e0b'; // Amber
    return '#ef4444'; // Red
  };

  const getStressLabel = () => {
    if (stressValue <= 33) return 'NORMAL';
    if (stressValue <= 66) return 'MILD';
    return 'HIGH';
  };

  const getRotation = () => {
    return (stressValue / 100) * 180 - 90;
  };

  return (
    <div className="stress-meter-modern">
      <div className="meter-header">
        <h3>Stress Level</h3>
        <div className="live-badge">LIVE</div>
      </div>

      <div className="gauge-container">
        <svg viewBox="0 0 200 120" className="stress-gauge-svg">
          <defs>
            <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id="yellowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
            <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#f87171" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Gauge Background */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Green Zone */}
          <path
            d="M 20 100 A 80 80 0 0 1 60 30"
            fill="none"
            stroke="url(#greenGradient)"
            strokeWidth="16"
            strokeLinecap="round"
            filter="url(#glow)"
          />

          {/* Yellow Zone */}
          <path
            d="M 60 30 A 80 80 0 0 1 140 30"
            fill="none"
            stroke="url(#yellowGradient)"
            strokeWidth="16"
            strokeLinecap="round"
            filter="url(#glow)"
          />

          {/* Red Zone */}
          <path
            d="M 140 30 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#redGradient)"
            strokeWidth="16"
            strokeLinecap="round"
            filter="url(#glow)"
          />

          {/* Needle */}
          <line
            x1="100"
            y1="100"
            x2={100 + 65 * Math.cos((getRotation() * Math.PI) / 180)}
            y2={100 + 65 * Math.sin((getRotation() * Math.PI) / 180)}
            stroke={getStressColor()}
            strokeWidth="4"
            strokeLinecap="round"
            className="needle-modern"
            filter="url(#glow)"
          />

          {/* Center */}
          <circle cx="100" cy="100" r="10" fill={getStressColor()} filter="url(#glow)" />
        </svg>

        <div className="gauge-value">
          <div className="value-number">{Math.round(stressValue)}%</div>
          <div className="value-label" style={{ color: getStressColor() }}>
            {getStressLabel()}
          </div>
        </div>
      </div>

      <div className="stress-legend-modern">
        <div className="legend-item">
          <div className="legend-dot green"></div>
          <span>Normal</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot yellow"></div>
          <span>Mild</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot red"></div>
          <span>High</span>
        </div>
      </div>
    </div>
  );
}

// Modern Live Data Panel
function LiveDataPanel({ healthData, user }) {
  const getStressColor = () => {
    if (healthData.stressValue <= 33) return '#10b981';
    if (healthData.stressValue <= 66) return '#f59e0b';
    return '#ef4444';
  };

  const getStressStatus = () => {
    if (healthData.stressValue <= 33) return '🟢 NORMAL';
    if (healthData.stressValue <= 66) return '🟡 MILD STRESS';
    return '🔴 HIGH STRESS';
  };

  return (
    <div className="live-panel-modern">
      <div className="panel-header-modern">
        <div className="panel-title">
          <div className="panel-icon">📡</div>
          <div>
            <h3>Live Data Panel</h3>
            <p>Real-time health monitoring</p>
          </div>
        </div>
        <div className="live-indicator-modern">
          <span className="live-dot"></span>
          <span>LIVE</span>
        </div>
      </div>

      <div className="user-info-modern">
        <div className="info-item">
          <div className="info-icon">👤</div>
          <div className="info-content">
            <span className="info-label">Person ID</span>
            <span className="info-value">{user.personId}</span>
          </div>
        </div>
        <div className="info-item">
          <div className="info-icon">🏥</div>
          <div className="info-content">
            <span className="info-label">Condition</span>
            <span className="info-value">{user.condition}</span>
          </div>
        </div>
        <div className="info-item">
          <div className="info-icon">📊</div>
          <div className="info-content">
            <span className="info-label">Session Status</span>
            <span className="info-value recording">Recording</span>
          </div>
        </div>
      </div>

      <div className="metrics-grid-modern">
        <div className="metric-card-modern">
          <div className="metric-header">
            <span className="metric-icon-large">❤️</span>
            <span className="metric-badge pulse">Heart Rate</span>
          </div>
          <div className="metric-value-large">{healthData.heartRate}</div>
          <div className="metric-unit-large">BPM</div>
        </div>

        <div className="metric-card-modern">
          <div className="metric-header">
            <span className="metric-icon-large">✋</span>
            <span className="metric-badge gsr">GSR Value</span>
          </div>
          <div className="metric-value-large">{healthData.gsrValue}</div>
          <div className="metric-unit-large">μS</div>
        </div>

        <div className="metric-card-modern">
          <div className="metric-header">
            <span className="metric-icon-large">🫁</span>
            <span className="metric-badge oxygen">SpO2 Level</span>
          </div>
          <div className="metric-value-large">{healthData.spO2}</div>
          <div className="metric-unit-large">%</div>
        </div>

        <div className="metric-card-modern stress-card-modern">
          <div className="metric-header">
            <span className="metric-icon-large">⚠️</span>
            <span className="metric-badge stress">Stress Status</span>
          </div>
          <div className="metric-value-large" style={{ color: getStressColor() }}>
            {getStressStatus()}
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Live Graphs
function LiveGraphs({ healthData }) {
  const [pulseData, setPulseData] = useState([]);
  const [gsrData, setGsrData] = useState([]);
  const [timeLabels, setTimeLabels] = useState([]);

  useEffect(() => {
    setPulseData(prev => [...prev.slice(-15), healthData.heartRate]);
    setGsrData(prev => [...prev.slice(-15), healthData.gsrValue]);
    setTimeLabels(prev => [...prev.slice(-15), new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})]);
  }, [healthData]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 12,
        displayColors: false,
        callbacks: {
          title: function(context) {
            return `Time: ${context[0].label}`;
          },
          label: function(context) {
            return `${context.dataset.label}: ${context.parsed.y}`;
          }
        }
      }
    },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: '#6b7280',
            maxTicksLimit: 4
          }
        },
        y: {
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            color: '#6b7280'
          }
        }
      },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 8
      },
      line: {
        tension: 0.4,
        borderWidth: 3
      }
    },
    interaction: {
      intersect: false,
      mode: 'index'
    }
  };

  const pulseChartOptions = {
    ...chartOptions,
    scales: {
      ...chartOptions.scales,
      y: {
        ...chartOptions.scales.y,
        min: 50,
        max: 120,
        title: {
          display: true,
          text: 'Heart Rate (BPM)',
          color: '#6b7280'
        }
      }
    }
  };

  const gsrChartOptions = {
    ...chartOptions,
    scales: {
      ...chartOptions.scales,
      y: {
        ...chartOptions.scales.y,
        min: 400,
        max: 650,
        title: {
          display: true,
          text: 'GSR (μS)',
          color: '#6b7280'
        }
      }
    }
  };

  const pulseChartData = {
    labels: timeLabels,
    datasets: [
      {
        label: 'Heart Rate',
        data: pulseData,
        borderColor: '#ec4899',
        backgroundColor: 'rgba(236, 72, 153, 0.1)',
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 8,
        pointBackgroundColor: '#ec4899',
        pointBorderColor: '#fff',
        pointBorderWidth: 2
      }
    ]
  };

  const gsrChartData = {
    labels: timeLabels,
    datasets: [
      {
        label: 'GSR',
        data: gsrData,
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 8,
        pointBackgroundColor: '#8b5cf6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2
      }
    ]
  };

  return (
    <div className="graphs-modern">
      <div className="panel-header-modern">
        <div className="panel-title">
          <div className="panel-icon">📈</div>
          <div>
            <h3>Live Graphs</h3>
            <p>Real-time health trends</p>
          </div>
        </div>
        <div className="live-indicator-modern">
          <span className="live-dot"></span>
          <span>LIVE</span>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-wrapper-modern">
          <div className="chart-title-modern">
            <span className="chart-icon">❤️</span>
            Heart Rate vs Time
          </div>
          <div className="chart-content">
            <Line data={pulseChartData} options={pulseChartOptions} />
          </div>
        </div>

        <div className="chart-wrapper-modern">
          <div className="chart-title-modern">
            <span className="chart-icon">✋</span>
            GSR vs Time
          </div>
          <div className="chart-content">
            <Line data={gsrChartData} options={gsrChartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Modern ML Prediction Output
function MLPredictionOutput({ healthData, predictions }) {
  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return '#10b981';
    if (confidence >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getPredictionColor = () => {
    if (healthData.stressValue > 66) return '#ef4444';
    if (healthData.stressValue > 33) return '#f59e0b';
    return '#10b981';
  };

  return (
    <div className="ml-prediction-modern">
      <div className="panel-header-modern">
        <div className="panel-title">
          <div className="panel-icon">🤖</div>
          <div>
            <h3>ML Prediction</h3>
            <p>AI-powered analysis</p>
          </div>
        </div>
        <div className="ai-badge-modern">AI</div>
      </div>

      <div className="prediction-content">
        <div className="main-prediction-card">
          <div className="prediction-icon">🎯</div>
          <div className="prediction-text">Predicted State</div>
          <div
            className="prediction-result"
            style={{ color: getPredictionColor() }}
          >
            {healthData.stressValue > 66 ? 'HIGH STRESS' :
             healthData.stressValue > 33 ? 'MILD STRESS' : 'NORMAL'}
          </div>
        </div>

        <div className="confidence-section">
          <div className="confidence-label">Model Confidence</div>
          <div className="confidence-bar-modern">
            <div
              className="confidence-fill-modern"
              style={{
                width: `${predictions.confidence}%`,
                backgroundColor: getConfidenceColor(predictions.confidence)
              }}
            >
              <span>{predictions.confidence}%</span>
            </div>
          </div>
        </div>

        <div className="prediction-details-modern">
          <div className="detail-row">
            <span className="detail-icon">💡</span>
            <div className="detail-content">
              <span className="detail-title">Input Features</span>
              <span className="detail-text">HR: {healthData.heartRate} | GSR: {healthData.gsrValue}</span>
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-icon">⏱️</span>
            <div className="detail-content">
              <span className="detail-title">Processing Time</span>
              <span className="detail-text">{predictions.processingTime}ms</span>
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-icon">🔖</span>
            <div className="detail-content">
              <span className="detail-title">Model Version</span>
              <span className="detail-text">{predictions.modelVersion}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Modern Data History Table
function DataHistoryTable({ healthHistory, onDownloadCSV }) {
  return (
    <div className="history-table-modern">
      <div className="panel-header-modern">
        <div className="panel-title">
          <div className="panel-icon">📊</div>
          <div>
            <h3>Data History</h3>
            <p>Session records and analytics</p>
          </div>
        </div>
        <button className="download-btn-modern" onClick={onDownloadCSV}>
          <span className="btn-icon">📥</span>
          <span>Download CSV</span>
        </button>
      </div>

      <div className="table-wrapper-modern">
        <table className="table-modern">
          <thead>
            <tr>
              <th>🕐 Timestamp</th>
              <th>❤️ Heart Rate</th>
              <th>🫁 SpO2</th>
              <th>✋ GSR</th>
              <th>⚠️ Stress</th>
              <th>🎯 Prediction</th>
            </tr>
          </thead>
          <tbody>
            {healthHistory.slice(-8).reverse().map((entry, index) => (
              <tr key={index}>
                <td className="time-cell">{new Date(entry.timestamp).toLocaleTimeString()}</td>
                <td className={entry.heartRate > 100 ? 'high-value' : 'normal-value'}>
                  {entry.heartRate} BPM
                </td>
                <td className="normal-value">{entry.spO2}%</td>
                <td className={entry.gsrValue > 550 ? 'high-value' : 'normal-value'}>
                  {entry.gsrValue} μS
                </td>
                <td>
                  <span className={`stress-badge-modern ${entry.stressLevel.toLowerCase()}`}>
                    {entry.stressLevel}
                  </span>
                </td>
                <td>{entry.prediction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Enhanced Alert Notification
function AlertNotification({ showAlert, onDismiss, onStartBreathing }) {
  if (!showAlert) return null;

  return (
    <div className="alert-overlay-modern">
      <div className="alert-modal-modern">
        <div className="alert-header-modern">
          <div className="alert-icon-large">⚠️</div>
          <h2>Stress Detected!</h2>
          <button className="close-modal-btn" onClick={onDismiss}>✕</button>
        </div>

        <div className="alert-body">
          <div className="alert-message">
            <p className="main-message">😌 Take a deep breath</p>
            <p className="sub-message">We've detected elevated stress levels. Let's help you relax.</p>
          </div>

          <div className="breathing-steps">
            <h4>📋 Breathing Exercise</h4>
            <div className="steps-list">
              <div className="step-item">
                <span className="step-number">1</span>
                <span className="step-text">Inhale slowly through your nose for 4 seconds</span>
              </div>
              <div className="step-item">
                <span className="step-number">2</span>
                <span className="step-text">Hold your breath for 4 seconds</span>
              </div>
              <div className="step-item">
                <span className="step-number">3</span>
                <span className="step-text">Exhale slowly through your mouth for 4 seconds</span>
              </div>
              <div className="step-item">
                <span className="step-number">4</span>
                <span className="step-text">Repeat 3-4 times until calm</span>
              </div>
            </div>
          </div>
        </div>

        <div className="alert-actions">
          <button className="btn-alert-primary-modern" onClick={onStartBreathing}>
            <span className="btn-icon">🌬️</span>
            <span>Start Breathing Exercise</span>
          </button>
          <button className="btn-alert-secondary-modern" onClick={onDismiss}>
            <span>Dismiss Alert</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Enhanced Breathing Exercise
function BreathingExercise({ onComplete, onClose }) {
  const [breathingPhase, setBreathingPhase] = useState('inhale');
  const [counter, setCounter] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prev => {
        if (prev > 1) return prev - 1;

        setBreathingPhase(prevPhase => {
          if (prevPhase === 'inhale') return 'hold';
          if (prevPhase === 'hold') return 'exhale';
          return 'inhale';
        });

        return 4;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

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

  return (
    <div className="breathing-overlay-modern">
      <div className="breathing-modal-modern">
        <button className="close-exercise-btn" onClick={onClose}>✕</button>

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

        <button className="complete-btn-modern" onClick={onComplete}>
          ✅ Complete Exercise
        </button>
      </div>
    </div>
  );
}

// Modern Dashboard
function Dashboard({ healthData, user, onAlert }) {
  const [predictions, setPredictions] = useState({
    confidence: 87,
    processingTime: 45,
    modelVersion: 'v2.1'
  });

  useEffect(() => {
    if (healthData.stressValue > 66) {
      onAlert();
    }

    setPredictions({
      confidence: Math.floor(Math.random() * (95 - 75 + 1)) + 75,
      processingTime: Math.floor(Math.random() * (60 - 30 + 1)) + 30,
      modelVersion: 'v2.1'
    });
  }, [healthData.stressValue, onAlert]);

  return (
    <div className="dashboard-modern">
      <div className="dashboard-header-modern">
        <div className="header-content">
          <div className="header-left">
            <h1>Anxiety Monitor</h1>
            <p>Advanced Health Monitoring Dashboard</p>
          </div>
          <div className="header-right">
            <div className="user-badge">
              <span className="badge-icon">👤</span>
              <span className="badge-text">{user.personId}</span>
            </div>
            <div className="status-badge active">
              <span className="status-dot"></span>
              <span>Session Active</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid-modern">
        <div className="grid-item-large">
          <LiveDataPanel healthData={healthData} user={user} />
        </div>

        <div className="grid-item-small">
          <CircularStressMeter
            stressValue={healthData.stressValue}
          />
        </div>
      </div>

      <div className="grid-item-wide">
        <LiveGraphs healthData={healthData} />
      </div>

      <div className="grid-item-medium">
        <MLPredictionOutput healthData={healthData} predictions={predictions} />
      </div>
    </div>
  );
}

// Modern History Screen
function HistoryScreen({ healthHistory, onDownloadCSV }) {
  const stats = {
    total: healthHistory.length,
    avgHeartRate: Math.round(healthHistory.reduce((sum, h) => sum + h.heartRate, 0) / healthHistory.length),
    highStress: healthHistory.filter(h => h.stressLevel === 'HIGH').length
  };

  return (
    <div className="history-screen-modern">
      <div className="dashboard-header-modern">
        <div className="header-content">
          <div className="header-left">
            <h1>Health History</h1>
            <p>Data analytics and session records</p>
          </div>
          <div className="header-right">
            <button className="download-all-btn" onClick={onDownloadCSV}>
              📥 Download All Data
            </button>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card-modern">
          <div className="stat-icon-wrapper blue">
            <span className="stat-icon">📊</span>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Readings</div>
          </div>
        </div>

        <div className="stat-card-modern">
          <div className="stat-icon-wrapper pink">
            <span className="stat-icon">❤️</span>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.avgHeartRate}</div>
            <div className="stat-label">Avg Heart Rate</div>
          </div>
        </div>

        <div className="stat-card-modern">
          <div className="stat-icon-wrapper red">
            <span className="stat-icon">⚠️</span>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.highStress}</div>
            <div className="stat-label">High Stress Episodes</div>
          </div>
        </div>
      </div>

      <div className="grid-item-wide">
        <DataHistoryTable
          healthHistory={healthHistory}
          onDownloadCSV={onDownloadCSV}
        />
      </div>
    </div>
  );
}

// Modern Navigation
function ModernNav({ currentScreen, setCurrentScreen }) {
  return (
    <nav className="nav-modern">
      <button
        className={`nav-item-modern ${currentScreen === 'dashboard' ? 'active' : ''}`}
        onClick={() => setCurrentScreen('dashboard')}
      >
        <span className="nav-icon">📊</span>
        <span className="nav-text">Dashboard</span>
      </button>

      <button
        className={`nav-item-modern ${currentScreen === 'history' ? 'active' : ''}`}
        onClick={() => setCurrentScreen('history')}
      >
        <span className="nav-icon">📈</span>
        <span className="nav-text">History</span>
      </button>

      <button
        className="nav-item-modern"
        onClick={() => setCurrentScreen('login')}
      >
        <span className="nav-icon">🏠</span>
        <span className="nav-text">Home</span>
      </button>
    </nav>
  );
}

// Main App
function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [showAlert, setShowAlert] = useState(false);
  const [showBreathing, setShowBreathing] = useState(false);
  const [user, setUser] = useState({ personId: 'GUEST', condition: 'Unknown' });

  const [healthData, setHealthData] = useState({
    heartRate: 78,
    spO2: 97,
    gsrValue: 520,
    stressLevel: 'NORMAL',
    stressValue: 25
  });

  const [healthHistory, setHealthHistory] = useState([]);
  const [isRecording, setIsRecording] = useState(false);

  const handleStart = (userData) => {
    setUser(userData);
    setCurrentScreen('dashboard');
    setIsRecording(true);
    simulateRealTimeData();
  };

  const handleLogin = () => {
    alert('Login functionality can be implemented with backend integration.');
  };

  const simulateRealTimeData = () => {
    setInterval(() => {
      setHealthData(() => {
        const newHeartRate = Math.floor(Math.random() * (105 - 65 + 1)) + 65;
        const newSpO2 = Math.floor(Math.random() * (99 - 94 + 1)) + 94;
        const newGSR = Math.floor(Math.random() * (620 - 450 + 1)) + 450;

        let stressValue = 25;
        let prediction = 'Normal';

        if (newHeartRate > 95 || newGSR > 580) {
          stressValue = 85;
          prediction = 'High Stress';
        } else if (newHeartRate > 85 || newGSR > 530) {
          stressValue = 55;
          prediction = 'Mild Stress';
        }

        const stressLevel = stressValue > 66 ? 'HIGH' : stressValue > 33 ? 'MILD' : 'NORMAL';

        const newData = {
          heartRate: newHeartRate,
          spO2: newSpO2,
          gsrValue: newGSR,
          stressLevel: stressLevel,
          stressValue: stressValue
        };

        if (isRecording) {
          setHealthHistory(prev => {
            const newHistory = [...prev, {
              timestamp: Date.now(),
              ...newData,
              prediction: prediction
            }];
            return newHistory.slice(-100);
          });
        }

        return newData;
      });
    }, 3000);
  };

  const handleAlert = () => {
    setShowAlert(true);
  };

  const handleDismissAlert = () => {
    setShowAlert(false);
  };

  const handleStartBreathing = () => {
    setShowAlert(false);
    setShowBreathing(true);
  };

  const handleCompleteBreathing = () => {
    setShowBreathing(false);
    setHealthData(prev => ({
      ...prev,
      stressValue: Math.max(prev.stressValue - 30, 20),
      stressLevel: 'NORMAL',
      heartRate: Math.max(prev.heartRate - 15, 65)
    }));
  };

  const handleDownloadCSV = () => {
    const csvContent = [
      ['Timestamp', 'Heart Rate', 'SpO2', 'GSR', 'Stress Level', 'Prediction'].join(','),
      ...healthHistory.map(entry => [
        new Date(entry.timestamp).toLocaleString(),
        entry.heartRate,
        entry.spO2,
        entry.gsrValue,
        entry.stressLevel,
        entry.prediction
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anxiety_monitor_${user.personId}_${Date.now()}.csv`;
    a.click();
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen onStart={handleStart} onLogin={handleLogin} />;
      case 'dashboard':
        return (
          <>
            <Dashboard
              healthData={healthData}
              user={user}
              onAlert={handleAlert}
            />
            <AlertNotification
              showAlert={showAlert}
              onDismiss={handleDismissAlert}
              onStartBreathing={handleStartBreathing}
            />
            {showBreathing && (
              <BreathingExercise
                onComplete={handleCompleteBreathing}
                onClose={() => setShowBreathing(false)}
              />
            )}
          </>
        );
      case 'history':
        return (
          <HistoryScreen
            healthHistory={healthHistory}
            onDownloadCSV={handleDownloadCSV}
          />
        );
      default:
        return <LoginScreen onStart={handleStart} onLogin={handleLogin} />;
    }
  };

  return (
    <div className="app-modern">
      {renderScreen()}
      {currentScreen !== 'login' && (
        <ModernNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
      )}
    </div>
  );
}

export default App;