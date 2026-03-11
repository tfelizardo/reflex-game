import React from 'react';

const ResultScreen = ({ results, onRestart }) => {
    const { score, avgReaction } = results;

    const getRank = (score) => {
        if (score >= 60) return 'KING OF REFLEX';
        if (score >= 35) return 'NINJA';
        if (score >= 15) return 'MESTRE';
        return 'APRENDIZ';
    };

    const rank = getRank(score);

    return (
        <div className="screen">
            <div className="glass result-card">
                <div className="rank-badge"> Nível: {rank} 🏆</div>
                <h2>Fim de Jogo!</h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.4rem', margin: '0.5rem 0', textAlign: 'center' }}>
                    <div className="goal-item">
                        <span>Pontuação:</span>
                        <span className="goal-points">{score}</span>
                    </div>
                    <div className="goal-item">
                        <span>Tempo médio:</span>
                        <span className="goal-points">{avgReaction.toFixed(0)}ms</span>
                    </div>
                </div>

                <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button className="btn-primary" onClick={onRestart}>
                        Tentar Novamente
                    </button>
                </div>
                <div className="goals-container">
                    <div className="goals-title">Como ser KING OF REFLEX</div>
                    <div className="goals-list">
                        <div className="goal-item">
                            <span>Pontuação Mínima:</span>
                            <span className="goal-points">60 PTS</span>
                        </div>
                        <div className="goal-item">
                            <span>Reação Média:</span>
                            <span className="goal-points">&lt; 300 MS</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultScreen;
