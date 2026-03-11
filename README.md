# 🎯 reflex.game

Um mini jogo de reflexo desenvolvido com **React** para treinar e testar seu tempo de reação.
Clique nos alvos o mais rápido possível enquanto a dificuldade aumenta progressivamente!

---

## 🎮 Sobre o Projeto

Muito usado por jogadores de FPS para treinar a reação, o **reflex.game** é um jogo simples, porém desafiador. Seu objetivo é clicar nos alvos que aparecem aleatoriamente na tela.

Conforme sua pontuação aumenta, o jogo fica mais rápido e mais alvos surgem, testando seus reflexos ao máximo.

O projeto foi desenvolvido como forma de praticar conceitos avançados de **React**, como gerenciamento de estado complexo, animações com `requestAnimationFrame` e efeitos colaterais com `useEffect`.

---

## ✨ Funcionalidades

**Sistema de Níveis** – 4 níveis de dificuldade que desbloqueiam conforme sua pontuação:

* **0–14 pts:** APRENDIZ
* **15–34 pts:** MESTRE *(alvos ficam menores e mais rápidos)*
* **35–59 pts:** NINJA *(dificuldade aumenta ainda mais)*
* **60+ pts:** KING OF REFLEX *(modo máximo de dificuldade)*

Outras funcionalidades:

* ⏸️ **Sistema de Pausa** – Pause o jogo a qualquer momento ou ao subir de nível
* 🖱️ **Feedback Visual** – Rastro personalizado que segue seu mouse
* 🔊 **Feedback Sonoro** – Sons diferentes para cada clique nos alvos
* 📊 **Tela de Resultados** – Estatísticas detalhadas ao final da partida
* 📱 **Design Responsivo** – Funciona em diferentes tamanhos de tela

---

## 🚀 Tecnologias Utilizadas

* **React** – Biblioteca principal
* **JavaScript** – Lógica do jogo
* **CSS3** – Estilização e animações
* **Web Audio API** – Efeitos sonoros

---

## 📁 Estrutura do Projeto

```
reflex.game/
├── src/
│   ├── components/
│   │   ├── Game.jsx
│   │   ├── StartScreen.jsx
│   │   └── ResultScreen.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
│   └── index.html
├── package.json
└── README.md
```

---

## 🎯 Como Jogar

1. Clique em **"Começar Jogo"** na tela inicial
2. Você tem **30 segundos** para clicar no maior número possível de alvos
3. Clique nos **alvos laranjas** assim que aparecerem
4. A cada **15 pontos**, você sobe de nível e a dificuldade aumenta
5. Ao atingir **15, 35 e 60 pontos**, mensagens especiais aparecem
6. Quando o tempo acabar, veja seu desempenho na **tela de resultados**

---

## 🏆 Sistema de Pontuação

| Pontuação | Nível          | Características                  |
| --------- | -------------- | -------------------------------- |
| 0–14      | APRENDIZ       | Velocidade normal, alvos grandes |
| 15–34     | MESTRE         | +25% velocidade, alvos médios    |
| 35–59     | NINJA          | +50% velocidade, alvos pequenos  |
| 60+       | KING OF REFLEX | Velocidade máxima, alvos mínimos |

---

## 💻 Instalação e Execução

```bash
# Clone o repositório
git clone https://github.com/tfelizardo/reflex.game

# Entre no diretório
cd reflex.game

# Instale as dependências
npm install

# Execute o projeto
npm run dev
```

---

## 🧠 Conceitos React Aplicados

* Gerenciamento de estado com **useState**
* Controle de efeitos com **useEffect**
* Animações com **requestAnimationFrame**
* Componentização e separação de responsabilidades
* Manipulação de eventos e lógica de jogo em tempo real
