import React, { useState, useEffect, useCallback } from 'react';
import QuestionCard from './QuestionCard';
import Results from './Results';
import QuizSetup from './QuizSetup';
import QuestionNav from './QuestionNav';
// Removed questionsDataEs import
import { t } from '../i18n';
import { getCert, dataFile } from '../certs';
import {
  loadStats, saveStats, loadAchievements, saveAchievements,
  checkAndUnlockAchievements,
} from './Achievements';
import { updateWrongPool } from '../utils/storage';
import { saveMockResult, buildMockExam } from '../utils/mockExams';
import { prepareQuestion, applyOrder } from '../utils/shuffleOptions';

// Fisher-Yates shuffle
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}



const Quiz = ({ language, cert = 'ctfl', onClose, onNewAchievements }) => {
  const [isSetupPhase, setIsSetupPhase] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [mockNumber, setMockNumber] = useState(null);

  useEffect(() => {
    if (isSetupPhase || showResults || timeLeft <= 0) return;
    const timerId = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerId);
          setShowResults(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerId);
  }, [isSetupPhase, showResults, timeLeft]);

  // Save exam results when showResults becomes true
  useEffect(() => {
    if (!showResults || questions.length === 0) return;

    const correctCount = Object.values(userAnswers).filter(a => a.isCorrect).length;
    const pct = Math.round((correctCount / questions.length) * 100);

    // Bolsa de fallos para "Repasar mis fallos": añade los fallos y quita los aciertos
    updateWrongPool(questions, userAnswers, cert);
    if (mockNumber) saveMockResult(cert, mockNumber, pct);

    // Build chapter stats
    const chapterStats = {};
    questions.forEach((q, i) => {
      const ch = q.chapter;
      if (!chapterStats[ch]) chapterStats[ch] = { correct: 0, total: 0 };
      chapterStats[ch].total++;
      if (userAnswers[i]?.isCorrect) chapterStats[ch].correct++;
    });

    // Update global stats
    const stats = loadStats(cert);
    const newBestStreak = Math.max(stats.bestStreak || 0, currentStreak);
    const updatedStats = {
      ...stats,
      totalAnswered: (stats.totalAnswered || 0) + questions.length,
      totalCorrect: (stats.totalCorrect || 0) + correctCount,
      totalExams: (stats.totalExams || 0) + 1,
      passedExams: (stats.passedExams || 0) + (pct >= getCert(cert).exam.passPct ? 1 : 0),
      perfectExams: (stats.perfectExams || 0) + (pct === 100 ? 1 : 0),
      bestStreak: newBestStreak,
      examHistory: [
        ...(stats.examHistory || []),
        { date: new Date().toISOString(), total: questions.length, correct: correctCount, pct, chapterStats },
      ].slice(-50), // keep last 50 exams
    };

    // Study streak
    const today = new Date().toDateString();
    if (stats.lastStudyDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      updatedStats.studyStreak = stats.lastStudyDate === yesterday
        ? (stats.studyStreak || 0) + 1
        : 1;
      updatedStats.lastStudyDate = today;
    }

    saveStats(updatedStats, cert);

    // Check achievements
    const currentUnlocked = loadAchievements(cert);
    const { allUnlocked, newlyUnlocked } = checkAndUnlockAchievements(updatedStats, currentUnlocked);
    if (newlyUnlocked.length > 0) {
      saveAchievements(allUnlocked, cert);
      onNewAchievements && onNewAchievements(newlyUnlocked);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showResults, cert]);

  const startQuiz = useCallback((config) => {
    import(`../data/${dataFile('questions', cert, language)}.json`)
      .catch(() => import('../data/questions.json'))
      .then((module) => {
        const questionsData = module.default || module;
        let filtered = config.questions
          ? config.questions
          : config.mockNumber
            ? shuffle(buildMockExam(questionsData, getCert(cert), config.mockNumber))
            : [...questionsData];

    if (!config.questions && !config.mockNumber) {
      if (config.chapter !== 'all') {
        filtered = filtered.filter(q => q.chapter === config.chapter);
      }
      filtered = shuffle(filtered).slice(0, config.count);
    }

    // Barajar las opciones de cada pregunta (y adaptar las letras de la explicación)
    const randomizedQuestions = filtered.map((q) => prepareQuestion(q));

        setMockNumber(config.mockNumber || null);
        setQuestions(randomizedQuestions);
        setIsSetupPhase(false);
        setCurrentQuestionIndex(0);
        setShowResults(false);
        setUserAnswers({});
        setCurrentStreak(0);
        const tTotal = randomizedQuestions.length * (config.timePerQuestion || 90);
        setTimeLeft(tTotal);
        setTotalTime(tTotal);
      })
      .catch(err => {
        console.error("Error loading questions for lang", language, err);
        alert("Translation not available yet. Please wait a few seconds and try again.");
      });
  }, [language, cert]);

  // Translate active questions when language changes mid-quiz
  useEffect(() => {
    if (isSetupPhase || questions.length === 0) return;
    
    import(`../data/${dataFile('questions', cert, language)}.json`)
      .catch(() => import('../data/questions.json'))
      .then((module) => {
        const questionsData = module.default || module;
        setQuestions(prevQs => prevQs.map(prevQ => {
          const newQData = questionsData.find(q => q.id === prevQ.id);
          if (!newQData) return prevQ;
          const order = prevQ.optionMapping || newQData.options.map((_, i) => i);
          return {
            ...prevQ,
            ...applyOrder(newQData, order),
            original: newQData,
          };
        }));
      })
      .catch(err => console.error("Error translating questions on the fly", err));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, cert]);

  const handleOptionSelect = useCallback((index) => {
    setUserAnswers(prev => {
      if (prev[currentQuestionIndex]) return prev;
      const isCorrect = index === questions[currentQuestionIndex].correctAnswer;
      setCurrentStreak(s => isCorrect ? s + 1 : 0);
      return {
        ...prev,
        [currentQuestionIndex]: { selectedOption: index, isCorrect },
      };
    });
  }, [currentQuestionIndex, questions]);

  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(i => i + 1);
    } else {
      setShowResults(true);
    }
  }, [currentQuestionIndex, questions.length]);

  const handleRestart = useCallback(() => {
    setIsSetupPhase(true);
    setUserAnswers({});
    setTimeLeft(0);
    setTotalTime(0);
    setQuestions([]);
    setCurrentStreak(0);
  }, []);

  const calculateScore = () =>
    Object.values(userAnswers).filter(a => a.isCorrect).length;

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const timerWarning = !isSetupPhase && !showResults && timeLeft > 0 && timeLeft <= 300;
  const timerProgress = totalTime > 0 ? (timeLeft / totalTime) * 100 : 100;

  return (
    <div className={`quiz-main-container animate-in${!isSetupPhase && !showResults ? ' quiz-active' : ''}`}>
      <div className="card quiz-primary-card">
        {/* Timer progress bar at the very top of the card */}
        {!isSetupPhase && !showResults && (
          <div className="quiz-timer-track">
            <div
              className="quiz-timer-fill"
              style={{
                width: `${timerProgress}%`,
                background: timerWarning ? 'var(--error)' : timerProgress < 50 ? 'var(--warning)' : 'var(--primary)',
              }}
            />
          </div>
        )}

        {!isSetupPhase && !showResults && (
        <div className="card-header">
          <div className="card-title">
            {t('simulator')}
            {!isSetupPhase && !showResults && (
              <span style={{ color: timerWarning ? 'var(--warning)' : 'var(--text-muted)', fontSize: '1rem', marginLeft: '1rem' }}>
                {t('time')}: {formatTime(timeLeft)}
              </span>
            )}
            {!isSetupPhase && !showResults && currentStreak >= 3 && (
              <span style={{ color: 'var(--pass)', fontSize: '0.95rem', marginLeft: '1rem' }}>{t('streakLabel', { n: currentStreak })}</span>
            )}
          </div>
        </div>
        )}

        <div className="card-body">
          {isSetupPhase ? (
            <QuizSetup onStartQuiz={startQuiz} language={language} cert={cert} />
          ) : showResults ? (
            <Results
              score={calculateScore()}
              totalQuestions={questions.length}
              userAnswers={userAnswers}
              questions={questions}
              cert={cert}
              mockNumber={mockNumber}
              onRestart={handleRestart}
            />
          ) : (
            <div className="quiz-active-layout">
              <div className="quiz-nav-top">
                <QuestionNav
                  totalQuestions={questions.length}
                  currentQuestionIndex={currentQuestionIndex}
                  userAnswers={userAnswers}
                  onJump={setCurrentQuestionIndex}
                  onFinish={() => setShowResults(true)}
                />
              </div>
              <div className="quiz-question-area">
                <QuestionCard
                  key={currentQuestionIndex}
                  questionData={questions[currentQuestionIndex]}
                  currentQuestionIndex={currentQuestionIndex}
                  totalQuestions={questions.length}
                  selectedOption={userAnswers[currentQuestionIndex]?.selectedOption ?? null}
                  handleOptionSelect={handleOptionSelect}
                  handleNextQuestion={handleNextQuestion}
                  isAnswered={!!userAnswers[currentQuestionIndex]}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
