import { useState, useEffect } from 'react';
import './App.css';

const PREMIUM_CODE = "987654321";
const REGULAR_TIME = 120; // 2 minutes in seconds
const PREMIUM_TIME = 15; // 15 seconds in seconds

// Random girl names for premium results
const GIRL_NAMES = [
  'Анна', 'Мария', 'Елена', 'София', 'Дарья', 'Виктория',
  'Алиса', 'Ксения', 'Полина', 'Милана', 'Ева', 'Лиза',
  'Агата', 'Раяна', 'Диана', 'Настя', 'Кира', 'Ульяна'
];

function App() {
  const [step, setStep] = useState('main'); // main, input, loading, result
  const [motherName, setMotherName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [premiumCode, setPremiumCode] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [result, setResult] = useState(null);
  const [timeLeft, setTimeLeft] = useState(REGULAR_TIME);
  const [error, setError] = useState('');

  // Timer logic
  useEffect(() => {
    if (step === 'loading' && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (step === 'loading' && timeLeft === 0) {
      generateResult();
    }
  }, [step, timeLeft]);

  const generateResult = () => {
    // Random result: ~30% chance of pregnancy
    const isPregnant = Math.random() < 0.3;
    
    if (isPregnant) {
      // Random weeks between 2 and 10
      const weeks = Math.floor(Math.random() * 9) + 2;
      setResult({ pregnant: true, weeks });
    } else {
      setResult({ pregnant: false });
    }
    setStep('result');
  };

  const handleStart = () => {
    setStep('input');
    setError('');
  };

  const handleVerifyPremium = () => {
    if (premiumCode === PREMIUM_CODE) {
      setIsPremium(true);
      setStep('loading');
      setTimeLeft(PREMIUM_TIME);
    } else {
      setError('Неверный код премиума. Попробуйте снова.');
    }
  };

  const handleInputChange = () => {
    // Validate that only letters are allowed (Cyrillic and Latin)
    const nameRegex = /^[a-zA-Zа-яА-ЯёЁ\s]*$/;
    if (!nameRegex.test(motherName)) {
      setError('Имя должно содержать только буквы');
      return;
    }
    if (!nameRegex.test(fatherName)) {
      setError('Имя должно содержать только буквы');
      return;
    }
    
    if (motherName.trim() === '' || fatherName.trim() === '') {
      setError('Пожалуйста, введите оба имени');
      return;
    }

    // Start the loading process
    setStep('loading');
    setTimeLeft(isPremium ? PREMIUM_TIME : REGULAR_TIME);
  };

  const handleReset = () => {
    setStep('main');
    setMotherName('');
    setFatherName('');
    setPremiumCode('');
    setIsPremium(false);
    setResult(null);
    setError('');
  };

  return (
    <div className="container">
      {/* Main screen */}
      {step === 'main' && (
        <div className="main-screen">
          <div className="header">
            <h1>Тест на беременность</h1>
            <p className="subtitle">Быстрый и точный результат</p>
          </div>
          <button className="start-btn" onClick={handleStart}>
            Проверить беременность
          </button>
        </div>
      )}

      {/* Input screen */}
      {step === 'input' && (
        <div className="input-screen">
          <h2>Введите данные</h2>
          
          <div className="form-group">
            <label htmlFor="mother-name">Имя матери:</label>
            <input
              type="text"
              id="mother-name"
              value={motherName}
              onChange={(e) => setMotherName(e.target.value)}
              placeholder="Введите имя..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="father-name">Имя отца:</label>
            <input
              type="text"
              id="father-name"
              value={fatherName}
              onChange={(e) => setFatherName(e.target.value)}
              placeholder="Введите имя..."
            />
          </div>

          {!isPremium && (
            <div className="form-group premium-section">
              <label htmlFor="premium-code">Код премиум:</label>
              <input
                type="password"
                id="premium-code"
                value={premiumCode}
                onChange={(e) => setPremiumCode(e.target.value)}
                placeholder="Введите код премиум..."
              />
              <button className="verify-btn" onClick={handleVerifyPremium}>
                Активировать премиум
              </button>
            </div>
          )}

          {error && <p className="error">{error}</p>}

          <div className="buttons">
            <button className="submit-btn" onClick={handleInputChange}>
              Получить результат
            </button>
            <button className="back-btn" onClick={() => setStep('main')}>
              Назад
            </button>
          </div>
        </div>
      )}

      {/* Loading screen */}
      {step === 'loading' && (
        <div className="loading-screen">
          <div className="loader">
            <div className="spinner"></div>
            <p className="loading-text">Анализируем данные...</p>
            <p className="timer">{timeLeft} секунд</p>
          </div>
          {isPremium && (
            <p className="premium-note">Премиум режим: результат скоро!</p>
          )}
        </div>
      )}

      {/* Result screen */}
      {step === 'result' && result && (
        <div className="result-screen">
          <h2>Результат</h2>
          
          {!result.pregnant ? (
            <div className="not-pregnant">
              <p className="result-text">Не беременна</p>
              <p className="info">Ваш тест показал отрицательный результат.</p>
            </div>
          ) : (
            <div className="pregnant">
              <p className="result-text">Вы беременны</p>
              <p className="weeks">{result.weeks} недель</p>
              
              {isPremium && (
                <div className="child-name">
                  <p className="name-label">Имя вашего ребенка:</p>
                  <p className="name-value">{GIRL_NAMES[Math.floor(Math.random() * GIRL_NAMES.length)]}</p>
                </div>
              )}
            </div>
          )}

          <button className="restart-btn" onClick={handleReset}>
            Новый тест
          </button>
        </div>
      )}
    </div>
  );
}

export default App;