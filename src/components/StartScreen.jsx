import React from 'react';

const StartScreen = ({ onStart }) => {
    return (
        <div className="screen">
            <div className="glass result-card">
                <p>Teste sua velocidade! Clique nos alvos o mais rápido possível antes que eles desapareçam.</p>
                <div style={{ marginTop: '0.5rem' }}>
                    <button className="btn-primary" onClick={onStart}>
                        Começar Jogo
                    </button>
                </div>
                <div className="goals-container">
                    <table className="levels-table">
                        <thead>
                            <tr>
                                <th>Pontos</th>
                                <th>Nível</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>0 – 14</td>
                                <td>APRENDIZ</td>
                            </tr>
                            <tr>
                                <td>15 – 34</td>
                                <td>MESTRE</td>
                            </tr>
                            <tr>
                                <td>35 – 59</td>
                                <td>NINJA</td>
                            </tr>
                            <tr className="highlight-row">
                                <td>60+</td>
                                <td>KING OF REFLEX</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StartScreen;
