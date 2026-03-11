import React, { useState, useEffect, useRef } from 'react';

const Game = ({ onEnd, onHome, onScoreUpdate }) => {
    const [timeLeft, setTimeLeft] = useState(45);
    const [score, setScore] = useState(0);
    const [targets, setTargets] = useState([]); // Array of { id, x, y, spawnTime }
    const [isPaused, setIsPaused] = useState(false);
    const [trail, setTrail] = useState([]);
    const [levelUpMessage, setLevelUpMessage] = useState(null);
    const triggeredMilestones = useRef(new Set());

    const gameContainerRef = useRef(null);
    const nextId = useRef(0);
    const lastSpawnTime = useRef(Date.now());
    const requestRef = useRef();
    const timerRef = useRef();

    // Sound generator
    const playSound = (freq = 440, type = 'sine', duration = 0.1) => {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();

            oscillator.type = type;
            oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);

            gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

            oscillator.start();
            oscillator.stop(audioCtx.currentTime + duration);
        } catch (e) {
            console.error('Audio error:', e);
        }
    };

    // Game Timer
    useEffect(() => {
        if (isPaused || levelUpMessage) return;

        timerRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timerRef.current);
    }, [isPaused, levelUpMessage]);

    // End game when time is up
    useEffect(() => {
        if (timeLeft === 0) {
           
            onEnd({ score, avgReaction: 250 }); 
        }
    }, [timeLeft]);

    const spawnTarget = (initialY = -10) => {
        const x = Math.random() * 80 + 10; 
        const newTarget = {
            id: nextId.current++,
            x: x,
            y: initialY,
            spawnTime: Date.now()
        };
        setTargets(prev => [...prev, newTarget]);
        lastSpawnTime.current = Date.now();
    };

    // Initial spawning: 3 targets distributed
    useEffect(() => {
        for (let i = 0; i < 3; i++) {
            spawnTarget(Math.random() * 60 - 20); // Some on screen, some above
        }
    }, []);

    const updateGame = () => {
        if (isPaused || levelUpMessage) {
            requestRef.current = requestAnimationFrame(updateGame);
            return;
        }

        const now = Date.now();

        // Lógica de Progressão (4 Níveis)
        let baseSpeed = 0.22;
        let minBalls = 3;

        if (score >= 60) {
            baseSpeed = 0.58;
            minBalls = 6;
        } else if (score >= 35) {
            baseSpeed = 0.42;
            minBalls = 5;
        } else if (score >= 15) {
            baseSpeed = 0.30;
            minBalls = 4;
        }

        const fallSpeed = baseSpeed + ((score % 15) * 0.003);

        setTargets(prev => {
            const newTargets = [...prev];
            if (newTargets.length < minBalls) {
                const x = Math.random() * 80 + 10;
                newTargets.push({
                    id: nextId.current++,
                    x: x,
                    y: -5, // Slightly higher to start visible but not overlapping too much
                    spawnTime: now
                });
            }

            return newTargets
                .map(t => ({ ...t, y: t.y + fallSpeed }))
                .filter(t => t.y < 110);
        });

        requestRef.current = requestAnimationFrame(updateGame);
    };

    useEffect(() => {
        requestRef.current = requestAnimationFrame(updateGame);
        return () => cancelAnimationFrame(requestRef.current);
    }, [isPaused, levelUpMessage, score]); // Re-bind when score changes to update difficulty values in loop if closure issues occur

    const handleTargetClick = (id) => {
        if (isPaused || levelUpMessage) return;

        playSound(600 + (score * 10), 'sine', 0.1);

        setTargets(prev => prev.map(t => t.id === id ? { ...t, isDying: true } : t));
        const newScore = score + 1;
        setScore(newScore);

        // Remove target after animation
        setTimeout(() => {
            setTargets(prev => prev.filter(t => t.id !== id));
        }, 400);

        // Milestone Logic
        // Novos Marcos de Pontuação: 15, 35, 60
        if (newScore === 15 && !triggeredMilestones.current.has(15)) {
            triggeredMilestones.current.add(15);
            setLevelUpMessage({ title: 'MESTRE', subtitle: 'NÍVEL 2: DESBLOQUEADO' });
            setIsPaused(true);
        } else if (newScore === 35 && !triggeredMilestones.current.has(35)) {
            triggeredMilestones.current.add(35);
            setLevelUpMessage({ title: 'NINJA', subtitle: 'NÍVEL 3: DESBLOQUEADO' });
            setIsPaused(true);
        } else if (newScore === 45 && !triggeredMilestones.current.has(45)) {
            triggeredMilestones.current.add(45);
            setTimeLeft(prev => prev + 25);
        } else if (newScore === 60 && !triggeredMilestones.current.has(60)) {
            triggeredMilestones.current.add(60);
            setLevelUpMessage({ title: 'KING OF REFLEX', subtitle: 'NÍVEL MAX: DESBLOQUEADO' });
            setIsPaused(true);
        }
    };

    const handleMouseMove = (e) => {
        if (isPaused) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const newPoint = { id: Date.now() + Math.random(), x, y };
        setTrail((prev) => [...prev.slice(-15), newPoint]);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setTrail((prev) => prev.slice(1));
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="game-container" onMouseMove={handleMouseMove} ref={gameContainerRef}>
            {trail.map((point, index) => (
                <div
                    key={point.id}
                    className="cursor-trail"
                    style={{
                        left: point.x,
                        top: point.y,
                        opacity: (index / trail.length) * 0.5,
                        transform: `scale(${index / trail.length})`
                    }}
                />
            ))}

            {levelUpMessage && (
                <div className="level-up-overlay">
                    <div className="level-title">{levelUpMessage.title}</div>
                    <div className="level-subtitle">{levelUpMessage.subtitle}</div>
                    <button
                        className="btn-primary"
                        onClick={() => {
                            setLevelUpMessage(null);
                            setIsPaused(false);
                        }}
                    >
                        Continuar
                    </button>
                </div>
            )}

            <div className={`ui-overlay glass ${isPaused && !levelUpMessage ? 'paused' : ''}`}>
                <div className="stat-box">
                    <div className="stat-label">Tempo</div>
                    <div className="stat-value">{timeLeft}s</div>
                </div>
                <div className="stat-box" style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        className="pause-btn"
                        onClick={() => setIsPaused(!isPaused)}
                        style={{ pointerEvents: 'auto' }}
                    >
                        {isPaused ? 'Continue' : 'Pause'}
                    </button>
                    <button
                        className="pause-btn home-btn"
                        onClick={onHome}
                        style={{ pointerEvents: 'auto' }}
                    >
                        Home
                    </button>
                </div>
                <div className="stat-box">
                    <div className="stat-label">Pontos</div>
                    <div className="stat-value">{score}</div>
                </div>
            </div>

            {targets.map(target => {
                // Cálculo de tamanho dinâmico: 60px -> 45px
                let currentSize = 60;
                if (score >= 60) currentSize = 45;
                else if (score >= 35) currentSize = 50;
                else if (score >= 15) currentSize = 55;

                return (
                    <div
                        key={target.id}
                        className={`target ${target.isDying ? 'dying' : ''}`}
                        style={{
                            top: `${target.y}%`,
                            left: `${target.x}%`,
                            width: `var(--target-size, ${currentSize}px)`,
                            height: `var(--target-size, ${currentSize}px)`,
                            transform: `translate(-50%, -50%)`,
                            '--target-size': `${currentSize}px`
                        }}
                        onPointerDown={() => !target.isDying && handleTargetClick(target.id)}
                    >
                        {target.isDying && (
                            <>
                                <div className="target-half half-top" />
                                <div className="target-half half-bottom" />
                            </>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default Game;
