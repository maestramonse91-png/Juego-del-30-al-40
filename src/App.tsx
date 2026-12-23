import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CANDY_REWARDS,
  LEVELS,
  generateLevelChallenges,
} from './data/gameConfig';
import { getNumberNameEs } from './data/numbersEs';
import type { GameScreen, LevelChallenge, ProgressState } from './types';
import {
  playLevelComplete,
  playPop,
  playRetry,
  playSuccess,
  speakSpanish,
  stopSpeaking,
} from './utils/audio';
import { loadProgress, resetProgress, saveProgress } from './utils/storage';
import { TitleScreen } from './components/TitleScreen';
import { GameHud } from './components/GameHud';
import { WorldMap } from './components/WorldMap';
import { InstructionBar } from './components/InstructionBar';
import { LevelNavFooter } from './components/LevelNavFooter';
import { LevelCompleteModal } from './components/LevelCompleteModal';
import { CandyBagModal } from './components/CandyBagModal';
import { Level1Intro } from './components/levels/Level1Intro';
import { Level2Trace } from './components/levels/Level2Trace';
import { Level3DictationChoice } from './components/levels/Level3DictationChoice';
import { Level4DictationKeyboard } from './components/levels/Level4DictationKeyboard';
import { Level5CountCompare } from './components/levels/Level5CountCompare';
import { Level6CountKeyboard } from './components/levels/Level6CountKeyboard';
import { Level7Sequence } from './components/levels/Level7Sequence';

const PRAISE_WORDS = ['¡Muy bien!', '¡Excelente!', '¡Bravo!', '¡Lo lograste!', '¡Genial!'];
const TRACE_PASS_THRESHOLD = 0.48; // Generous kid-friendly dotted-number tracing threshold

type FeedbackState = {
  type: 'success' | 'retry' | 'next';
  message: string;
} | null;

function getChallengeVoiceText(ch: LevelChallenge): string {
  switch (ch.kind) {
    case 'intro':
      return getNumberNameEs(ch.number);
    case 'trace':
      return `Remarca con tu dedo el número ${getNumberNameEs(ch.number)}.`;
    case 'dictation-choice':
      return `Toca el número ${getNumberNameEs(ch.target)}.`;
    case 'dictation-keyboard':
      return `Escribe el número ${getNumberNameEs(ch.target)}.`;
    case 'count-compare':
      return `Cuenta los dulces y elige la bandeja con ${getNumberNameEs(ch.target)} dulces.`;
    case 'count-keyboard':
      return 'Cuenta los dulces y escribe cuántos hay.';
    case 'sequence': {
      const spokenParts = ch.sequence.map((n, i) =>
        i === ch.missingIndex ? 'qué número sigue' : getNumberNameEs(n)
      );
      return `Completa la secuencia: ${spokenParts.join(', ')}.`;
    }
  }
}

function getChallengeInstructionText(ch: LevelChallenge): string {
  switch (ch.kind) {
    case 'intro':
      return 'Escucha el número y toca Avanzar.';
    case 'trace':
      return 'Remarca con tu dedo el número punteado.';
    case 'dictation-choice':
      return 'Escucha el número y toca la opción correcta.';
    case 'dictation-keyboard':
      return 'Escucha al osito y escribe el número.';
    case 'count-compare':
      return 'Cuenta ambas bandejas y elige la correcta.';
    case 'count-keyboard':
      return 'Cuenta los dulces y escribe el número.';
    case 'sequence':
      return 'Elige el número que falta en la fila.';
  }
}

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [starPopKey, setStarPopKey] = useState(0);

  // Active level session state
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [queue, setQueue] = useState<LevelChallenge[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [solvedIds, setSolvedIds] = useState<Set<string>>(new Set());
  const [lives, setLives] = useState<number>(2);
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [starsThisLevel, setStarsThisLevel] = useState<number>(0);
  const [levelCompleteOpen, setLevelCompleteOpen] = useState<boolean>(false);

  // Per-question transient UI inputs
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [pickedSide, setPickedSide] = useState<'left' | 'right' | null>(null);
  const [keypadValue, setKeypadValue] = useState<string>('');

  const timeoutRef = useRef<number | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimer();
      stopSpeaking();
    };
  }, [clearPendingTimer]);

  // Persist progress whenever it changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const activeLevelMeta = LEVELS.find((l) => l.id === activeLevelId) ?? LEVELS[0];
  const currentChallenge = queue[currentIndex] ?? null;

  const speakCurrent = useCallback(
    (ch: LevelChallenge | null, soundOn: boolean) => {
      if (!ch) return;
      speakSpanish(getChallengeVoiceText(ch), soundOn, {
        rate: ch.kind === 'dictation-keyboard' || ch.kind === 'dictation-choice' ? 0.84 : 0.9,
      });
    },
    []
  );

  const soundEnabledRef = useRef(progress.soundEnabled);
  useEffect(() => {
    soundEnabledRef.current = progress.soundEnabled;
  }, [progress.soundEnabled]);

  // Reset per-question inputs & speak ONLY when moving to a new challenge
  const currentChallengeId = currentChallenge?.id ?? null;
  useEffect(() => {
    if (screen !== 'PLAYING' || !currentChallenge || levelCompleteOpen) return;

    setLives(2);
    setFeedback(null);
    setIsLocked(false);
    setSelectedOption(null);
    setPickedSide(null);
    setKeypadValue('');

    const speakTimer = window.setTimeout(() => {
      speakCurrent(currentChallenge, soundEnabledRef.current);
    }, 180);

    return () => {
      window.clearTimeout(speakTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, activeLevelId, currentIndex, currentChallengeId, levelCompleteOpen]);

  const awardStar = useCallback(() => {
    setProgress((prev) => ({ ...prev, stars: prev.stars + 1 }));
    setStarsThisLevel((prev) => prev + 1);
    setStarPopKey((k) => k + 1);
  }, []);

  const finishLevel = useCallback(() => {
    clearPendingTimer();
    setLevelCompleteOpen(true);
    playLevelComplete(progress.soundEnabled);

    const reward = CANDY_REWARDS[activeLevelMeta.rewardId];
    setProgress((prev) => {
      const nextCompleted = prev.completedLevels.includes(activeLevelId)
        ? prev.completedLevels
        : [...prev.completedLevels, activeLevelId].sort((a, b) => a - b);
      const nextUnlocked = Math.min(7, Math.max(prev.unlockedLevel, activeLevelId + 1));
      return {
        ...prev,
        completedLevels: nextCompleted,
        unlockedLevel: nextUnlocked,
      };
    });

    const congratsMsg =
      activeLevelId === 7
        ? `¡Felicidades! Completaste todos los niveles y ganaste ${reward.article}. Ya puedes abrir tu bolsita de dulces.`
        : `¡Felicidades! Completaste el nivel ${activeLevelId} y ganaste ${reward.article}.`;
    speakSpanish(congratsMsg, progress.soundEnabled);
  }, [activeLevelId, activeLevelMeta.rewardId, clearPendingTimer, progress.soundEnabled]);

  const startLevel = useCallback(
    (levelId: number) => {
      clearPendingTimer();
      stopSpeaking();
      const challenges = generateLevelChallenges(levelId);
      setActiveLevelId(levelId);
      setQueue(challenges);
      setCurrentIndex(0);
      setSolvedIds(new Set());
      setLives(2);
      setFeedback(null);
      setIsLocked(false);
      setStarsThisLevel(0);
      setSelectedOption(null);
      setPickedSide(null);
      setKeypadValue('');
      setLevelCompleteOpen(false);
      setScreen('PLAYING');
    },
    [clearPendingTimer]
  );

  const handleCorrectAnswer = useCallback(
    (ch: LevelChallenge) => {
      if (isLocked) return;
      clearPendingTimer();
      setIsLocked(true);

      const praise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
      playSuccess(progress.soundEnabled);
      speakSpanish(praise, progress.soundEnabled);
      setFeedback({ type: 'success', message: `${praise} +1 estrellita` });

      const alreadySolved = solvedIds.has(ch.id);
      if (!alreadySolved) {
        awardStar();
        setSolvedIds((prev) => {
          const next = new Set(prev);
          next.add(ch.id);
          return next;
        });
      }

      const isLast = currentIndex + 1 >= queue.length;
      timeoutRef.current = window.setTimeout(() => {
        if (isLast) {
          finishLevel();
        } else {
          setCurrentIndex((i) => i + 1);
        }
      }, 1150);
    },
    [isLocked, clearPendingTimer, progress.soundEnabled, solvedIds, awardStar, currentIndex, queue.length, finishLevel]
  );

  const handleWrongAnswer = useCallback(
    (ch: LevelChallenge, customRetryMsg?: string) => {
      if (isLocked) return;
      clearPendingTimer();
      playRetry(progress.soundEnabled);

      const remaining = lives - 1;
      setLives(Math.max(0, remaining));

      if (remaining > 0) {
        const msg = customRetryMsg ?? 'Inténtalo de nuevo';
        setFeedback({ type: 'retry', message: msg });
        speakSpanish('Inténtalo de nuevo', progress.soundEnabled);
        setIsLocked(true);
        timeoutRef.current = window.setTimeout(() => {
          setIsLocked(false);
          setSelectedOption(null);
          setPickedSide(null);
          if (ch.kind === 'dictation-keyboard' || ch.kind === 'count-keyboard') {
            setKeypadValue('');
          }
        }, 700);
      } else {
        // Exhausted 2 lives: automatically advance and re-queue this question at the end of the level
        setIsLocked(true);
        setFeedback({
          type: 'next',
          message: 'Inténtalo de nuevo más adelante',
        });
        speakSpanish(
          'Pasemos a la siguiente y la volveremos a intentar al final.',
          progress.soundEnabled
        );

        const requeued: LevelChallenge = {
          ...ch,
          id: `${ch.id}-retry-${Date.now()}`,
        };
        setQueue((prev) => [...prev, requeued]);

        timeoutRef.current = window.setTimeout(() => {
          setCurrentIndex((i) => i + 1);
        }, 1450);
      }
    },
    [isLocked, clearPendingTimer, progress.soundEnabled, lives]
  );

  // Level 1 helpers: mark learned on tap or advance
  const handleLevel1Learn = useCallback(() => {
    if (!currentChallenge || currentChallenge.kind !== 'intro') return;
    if (!solvedIds.has(currentChallenge.id)) {
      awardStar();
      playSuccess(progress.soundEnabled);
      setSolvedIds((prev) => {
        const next = new Set(prev);
        next.add(currentChallenge.id);
        return next;
      });
    }
  }, [currentChallenge, solvedIds, awardStar, progress.soundEnabled]);

  const handleGoPrev = () => {
    clearPendingTimer();
    stopSpeaking();
    playPop(progress.soundEnabled);
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    } else {
      setScreen('MAP');
    }
  };

  const handleGoNext = () => {
    if (!currentChallenge || isLocked) return;
    clearPendingTimer();
    playPop(progress.soundEnabled);

    if (currentChallenge.kind === 'intro') {
      if (!solvedIds.has(currentChallenge.id)) {
        awardStar();
        setSolvedIds((prev) => {
          const next = new Set(prev);
          next.add(currentChallenge.id);
          return next;
        });
      }
      if (currentIndex + 1 >= queue.length) {
        finishLevel();
      } else {
        setCurrentIndex((i) => i + 1);
      }
      return;
    }

    // For graded levels (2–7), allow instant advance if already answered correctly
    if (solvedIds.has(currentChallenge.id)) {
      if (currentIndex + 1 >= queue.length) {
        finishLevel();
      } else {
        setCurrentIndex((i) => i + 1);
      }
    } else {
      setFeedback({ type: 'next', message: 'Responde esta pregunta para avanzar' });
      speakCurrent(currentChallenge, progress.soundEnabled);
    }
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const nextSound = !prev.soundEnabled;
      if (!nextSound) stopSpeaking();
      return { ...prev, soundEnabled: nextSound };
    });
  };

  const handleGoMap = () => {
    clearPendingTimer();
    stopSpeaking();
    setLevelCompleteOpen(false);
    setScreen('MAP');
  };

  const handleResetProgress = () => {
    clearPendingTimer();
    stopSpeaking();
    const fresh = resetProgress();
    setProgress(fresh);
    setScreen('MAP');
  };

  // Count remaining retry questions to revisit
  const baseCount = activeLevelId === 1 ? 11 : 10;
  const retryQueueCount =
    currentIndex < baseCount
      ? Math.max(0, queue.length - baseCount)
      : Math.max(0, queue.length - currentIndex);
  const allCompleted = progress.completedLevels.length === 7;

  if (screen === 'TITLE') {
    return (
      <TitleScreen
        onStart={() => {
          playPop(progress.soundEnabled);
          setScreen('MAP');
          speakSpanish(
            '¡Bienvenido a La Dulcería de los Números! Elige un nivel en el mapa para comenzar.',
            progress.soundEnabled
          );
        }}
        hasProgress={progress.stars > 0 || progress.completedLevels.length > 0}
        soundEnabled={progress.soundEnabled}
        onToggleSound={handleToggleSound}
      />
    );
  }

  if (screen === 'CANDY_BAG') {
    return (
      <CandyBagModal
        completedLevels={progress.completedLevels}
        stars={progress.stars}
        soundEnabled={progress.soundEnabled}
        onSpeak={(text) => speakSpanish(text, progress.soundEnabled)}
        onBackToMap={handleGoMap}
        onPlayAgain={() => {
          const fresh = resetProgress();
          setProgress(fresh);
          setScreen('MAP');
        }}
      />
    );
  }

  if (screen === 'MAP') {
    return (
      <div className="min-h-dvh w-full bg-cream flex flex-col">
        <GameHud
          stars={progress.stars}
          starPopKey={starPopKey}
          soundEnabled={progress.soundEnabled}
          onToggleSound={handleToggleSound}
        />
        <WorldMap
          unlockedLevel={progress.unlockedLevel}
          completedLevels={progress.completedLevels}
          stars={progress.stars}
          onSelectLevel={(id) => {
            playPop(progress.soundEnabled);
            startLevel(id);
          }}
          onOpenBag={() => {
            playPop(progress.soundEnabled);
            setScreen('CANDY_BAG');
          }}
          onResetProgress={handleResetProgress}
        />
      </div>
    );
  }

  // PLAYING view
  return (
    <div className="min-h-dvh w-full bg-cream flex flex-col">
      <GameHud
        stars={progress.stars}
        starPopKey={starPopKey}
        soundEnabled={progress.soundEnabled}
        onToggleSound={handleToggleSound}
        levelNumber={activeLevelId}
        questionIndex={currentIndex}
        totalQuestions={queue.length}
        retryQueueCount={retryQueueCount}
        showMapButton
        onGoMap={handleGoMap}
      />

      {currentChallenge && (
        <>
          <InstructionBar
            text={getChallengeInstructionText(currentChallenge)}
            onReplay={() => speakCurrent(currentChallenge, progress.soundEnabled)}
            lives={currentChallenge.kind === 'intro' ? undefined : lives}
            maxLives={2}
            feedback={feedback}
          />

          <main className="flex-1 w-full flex flex-col items-center justify-center py-3 sm:py-5">
            {currentChallenge.kind === 'intro' && (
              <Level1Intro
                number={currentChallenge.number}
                candyVariant={currentChallenge.candyVariant}
                alreadyLearned={solvedIds.has(currentChallenge.id)}
                onSpeakNumber={() => speakCurrent(currentChallenge, progress.soundEnabled)}
                onMarkLearned={handleLevel1Learn}
              />
            )}

            {currentChallenge.kind === 'trace' && (
              <Level2Trace
                number={currentChallenge.number}
                strokeColor={currentChallenge.strokeColor}
                disabled={isLocked}
                onEvaluate={(coverage) => {
                  if (coverage >= TRACE_PASS_THRESHOLD) {
                    handleCorrectAnswer(currentChallenge);
                  } else {
                    handleWrongAnswer(
                      currentChallenge,
                      'Inténtalo de nuevo, remarca toda la forma'
                    );
                  }
                }}
              />
            )}

            {currentChallenge.kind === 'dictation-choice' && (
              <Level3DictationChoice
                options={currentChallenge.options}
                disabled={isLocked}
                selectedOption={selectedOption}
                target={currentChallenge.target}
                onReplay={() => speakCurrent(currentChallenge, progress.soundEnabled)}
                onSelect={(opt) => {
                  setSelectedOption(opt);
                  if (opt === currentChallenge.target) {
                    handleCorrectAnswer(currentChallenge);
                  } else {
                    handleWrongAnswer(currentChallenge);
                  }
                }}
              />
            )}

            {currentChallenge.kind === 'dictation-keyboard' && (
              <Level4DictationKeyboard
                inputValue={keypadValue}
                disabled={isLocked}
                onReplay={() => speakCurrent(currentChallenge, progress.soundEnabled)}
                onInputChange={(next) => {
                  playPop(progress.soundEnabled);
                  setKeypadValue(next);
                }}
                onSubmit={() => {
                  const parsed = Number(keypadValue);
                  if (parsed === currentChallenge.target) {
                    handleCorrectAnswer(currentChallenge);
                  } else {
                    handleWrongAnswer(currentChallenge);
                  }
                }}
              />
            )}

            {currentChallenge.kind === 'count-compare' && (
              <Level5CountCompare
                challengeId={currentChallenge.id}
                target={currentChallenge.target}
                other={currentChallenge.other}
                targetOnLeft={currentChallenge.targetOnLeft}
                candyVariant={currentChallenge.candyVariant}
                soundEnabled={progress.soundEnabled}
                disabled={isLocked}
                pickedSide={pickedSide}
                onChoose={(side, count) => {
                  setPickedSide(side);
                  if (count === currentChallenge.target) {
                    handleCorrectAnswer(currentChallenge);
                  } else {
                    handleWrongAnswer(currentChallenge);
                  }
                }}
              />
            )}

            {currentChallenge.kind === 'count-keyboard' && (
              <Level6CountKeyboard
                challengeId={currentChallenge.id}
                count={currentChallenge.target}
                variant={currentChallenge.candyVariant}
                soundEnabled={progress.soundEnabled}
                inputValue={keypadValue}
                disabled={isLocked}
                onInputChange={(next) => {
                  playPop(progress.soundEnabled);
                  setKeypadValue(next);
                }}
                onSubmit={() => {
                  const parsed = Number(keypadValue);
                  if (parsed === currentChallenge.target) {
                    handleCorrectAnswer(currentChallenge);
                  } else {
                    handleWrongAnswer(currentChallenge);
                  }
                }}
              />
            )}

            {currentChallenge.kind === 'sequence' && (
              <Level7Sequence
                sequence={currentChallenge.sequence}
                missingIndex={currentChallenge.missingIndex}
                options={currentChallenge.options}
                target={currentChallenge.target}
                disabled={isLocked}
                selectedOption={selectedOption}
                solved={solvedIds.has(currentChallenge.id)}
                onSelect={(opt) => {
                  setSelectedOption(opt);
                  if (opt === currentChallenge.target) {
                    handleCorrectAnswer(currentChallenge);
                  } else {
                    handleWrongAnswer(currentChallenge);
                  }
                }}
              />
            )}
          </main>

          <LevelNavFooter
            onPrev={handleGoPrev}
            onNext={handleGoNext}
            canPrev={true}
            canNext={!isLocked}
            prevLabel={currentIndex === 0 ? 'Mapa' : 'Retroceder'}
            nextLabel={
              currentChallenge.kind === 'intro' && currentIndex + 1 >= queue.length
                ? 'Terminar'
                : 'Avanzar'
            }
          />
        </>
      )}

      {levelCompleteOpen && (
        <LevelCompleteModal
          levelId={activeLevelId}
          levelTitle={activeLevelMeta.title}
          reward={CANDY_REWARDS[activeLevelMeta.rewardId]}
          starsEarnedThisLevel={starsThisLevel}
          hasNextLevel={activeLevelId < 7}
          allLevelsCompleted={allCompleted}
          onNextLevel={() => startLevel(activeLevelId + 1)}
          onBackToMap={handleGoMap}
          onOpenBag={() => {
            setLevelCompleteOpen(false);
            setScreen('CANDY_BAG');
          }}
        />
      )}
    </div>
  );
}
