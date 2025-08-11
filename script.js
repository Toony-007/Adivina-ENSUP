// Elementos del DOM
const playersListEl = document.getElementById('players-list');
const playerNameInput = document.getElementById('player-name');
const playerColorSelect = document.getElementById('player-color');
const addPlayerBtn = document.getElementById('add-player-btn');
const startGameBtn = document.getElementById('start-game-btn');
const rollDiceBtn = document.getElementById('roll-dice-btn');
const diceResultEl = document.getElementById('dice-result');
const gameBoardEl = document.getElementById('game-board');
const gameMessageEl = document.getElementById('game-message');

// Elementos de la sección de respuestas
const answersSection = document.getElementById('answers-section');
const answersContainer = document.getElementById('answers-container');
const toggleAnswersBtn = document.getElementById('toggle-answers-btn');

// Modales
const questionModal = document.getElementById('question-modal');
const questionTextEl = document.getElementById('question-text');
const answerInputEl = document.getElementById('answer-input');
const submitAnswerBtn = document.getElementById('submit-answer-btn');

const penaltyModal = document.getElementById('penalty-modal');
const penaltyTextEl = document.getElementById('penalty-text');
const completePenaltyBtn = document.getElementById('complete-penalty-btn');

const guessModal = document.getElementById('guess-modal');
const guessLocationSelect = document.getElementById('guess-location');
const submitGuessBtn = document.getElementById('submit-guess-btn');

const winnerModal = document.getElementById('winner-modal');
const winnerTextEl = document.getElementById('winner-text');
const newGameBtn = document.getElementById('new-game-btn');

// Estado del juego
let players = [];
let currentPlayerIndex = 0;
let gameStarted = false;
let secretLocation = '';

// Lugares del tablero
const locations = [
    { id: 'biblioteca', name: 'Biblioteca', icon: '📚' },
    { id: 'patio', name: 'Patio Central', icon: '🏞️' },
    { id: 'aulas', name: 'Aulas', icon: '🏫' },
    { id: 'laboratorios', name: 'Laboratorios', icon: '🧪' },
    { id: 'rectoria', name: 'Oficina de Rectoría', icon: '🏢' }
];

// Preguntas sobre la Escuela Normal Superior de Pasto
const questions = [
    {
        question: '¿En qué año fue fundada la Escuela Normal Superior de Pasto?',
        answer: '1911'
    },
    {
        question: '¿Cuál es el lema de la Escuela Normal Superior de Pasto?',
        answer: 'Formando maestros para el futuro'
    },
    {
        question: '¿Qué tipo de formación ofrece principalmente la Escuela Normal Superior?',
        answer: 'Formación de maestros'
    },
    {
        question: '¿Cuál es el nombre completo del fundador de la institución?',
        answer: 'Justo Pastor Rosero'
    },
    {
        question: '¿Qué colores representan a la Escuela Normal Superior de Pasto?',
        answer: 'Azul y blanco'
    },
    {
        question: '¿Cuál es el objetivo principal de la Escuela Normal Superior de Pasto?',
        answer: 'Formar maestros de calidad'
    },
    {
        question: '¿En qué departamento de Colombia se encuentra la Escuela Normal Superior de Pasto?',
        answer: 'Nariño'
    },
    {
        question: '¿Qué nivel educativo ofrece la Escuela Normal Superior de Pasto?',
        answer: 'Preescolar, primaria, secundaria y formación complementaria'
    }
];

// Penitencias divertidas relacionadas con la institución
const penalties = [
    'Canta el himno de la Escuela Normal Superior de Pasto',
    'Imita a un profesor famoso de la institución',
    'Recita el lema de la institución con voz de robot',
    'Dibuja el escudo de la institución con los ojos cerrados',
    'Cuenta un chiste relacionado con la vida estudiantil',
    'Haz 10 saltos mientras dices el nombre completo de la institución',
    'Inventa una porra para animar a la Escuela Normal',
    'Actúa como si estuvieras dando una clase a niños de primaria',
    'Baila como si estuvieras en un evento cultural de la institución',
    'Recita los valores de la institución al revés'
];

// Inicialización
function init() {
    addPlayerBtn.addEventListener('click', addPlayer);
    startGameBtn.addEventListener('click', startGame);
    rollDiceBtn.addEventListener('click', rollDice);
    submitAnswerBtn.addEventListener('click', checkAnswer);
    completePenaltyBtn.addEventListener('click', completePenalty);
    submitGuessBtn.addEventListener('click', checkGuess);
    newGameBtn.addEventListener('click', resetGame);
    toggleAnswersBtn.addEventListener('click', toggleAnswers);
    
    // Generar la sección de respuestas
    generateAnswersSection();
}

// Generar la sección de preguntas y respuestas
function generateAnswersSection() {
    answersContainer.innerHTML = '';
    
    questions.forEach(item => {
        const answerCard = document.createElement('div');
        answerCard.className = 'answer-card';
        
        const questionEl = document.createElement('h4');
        questionEl.textContent = item.question;
        
        const answerEl = document.createElement('p');
        answerEl.textContent = `Respuesta: ${item.answer}`;
        
        answerCard.appendChild(questionEl);
        answerCard.appendChild(answerEl);
        answersContainer.appendChild(answerCard);
    });
}

// Mostrar u ocultar la sección de respuestas
function toggleAnswers() {
    const isVisible = answersContainer.style.display !== 'none';
    
    if (isVisible) {
        answersContainer.style.display = 'none';
        toggleAnswersBtn.textContent = 'Mostrar respuestas';
    } else {
        answersContainer.style.display = 'grid';
        toggleAnswersBtn.textContent = 'Ocultar respuestas';
    }
}

// Agregar un jugador
function addPlayer() {
    const name = playerNameInput.value.trim();
    const color = playerColorSelect.value;
    
    if (!name) {
        alert('Por favor, ingresa un nombre para el jugador');
        return;
    }
    
    // Verificar si el color ya está en uso
    if (players.some(player => player.color === color)) {
        alert('Este color ya está en uso. Por favor, elige otro color.');
        return;
    }
    
    const player = {
        name,
        color,
        position: 0,
        canGuess: false
    };
    
    players.push(player);
    renderPlayersList();
    playerNameInput.value = '';
    
    // Habilitar el botón de inicio cuando hay al menos 4 jugadores
    if (players.length >= 4) {
        startGameBtn.disabled = false;
        gameMessageEl.textContent = '¡Listo para comenzar! Presiona "Iniciar Juego".';
    } else {
        gameMessageEl.textContent = `Agrega ${4 - players.length} jugador(es) más para comenzar.`;
    }
}

// Renderizar la lista de jugadores
function renderPlayersList() {
    playersListEl.innerHTML = '';
    
    players.forEach((player, index) => {
        const playerEl = document.createElement('div');
        playerEl.className = 'player-item';
        
        const tokenEl = document.createElement('div');
        tokenEl.className = 'player-token';
        tokenEl.style.backgroundColor = player.color;
        
        const nameEl = document.createElement('span');
        nameEl.textContent = player.name;
        
        if (gameStarted && index === currentPlayerIndex) {
            nameEl.style.fontWeight = 'bold';
            playerEl.style.backgroundColor = '#e9ecef';
        }
        
        playerEl.appendChild(tokenEl);
        playerEl.appendChild(nameEl);
        playersListEl.appendChild(playerEl);
    });
}

// Iniciar el juego
function startGame() {
    gameStarted = true;
    rollDiceBtn.disabled = false;
    startGameBtn.disabled = true;
    addPlayerBtn.disabled = true;
    playerNameInput.disabled = true;
    playerColorSelect.disabled = true;
    
    // Ocultar la sección de respuestas al iniciar el juego
    answersContainer.style.display = 'none';
    toggleAnswersBtn.textContent = 'Mostrar respuestas';
    
    // Seleccionar una ubicación secreta aleatoria
    secretLocation = locations[Math.floor(Math.random() * locations.length)].id;
    console.log('Ubicación secreta:', secretLocation); // Para depuración
    
    // Generar el tablero
    generateBoard();
    
    // Actualizar mensaje
    gameMessageEl.textContent = `Turno de ${players[currentPlayerIndex].name}. Tira el dado.`;
    
    // Actualizar la lista de jugadores
    renderPlayersList();
}

// Generar el tablero de juego
function generateBoard() {
    gameBoardEl.innerHTML = '';
    
    // Crear una matriz de 5x5 para el tablero
    for (let i = 0; i < 25; i++) {
        const cell = document.createElement('div');
        cell.className = 'board-cell';
        cell.dataset.index = i;
        
        // Asignar tipos de casillas (preguntas, penitencias, ubicaciones)
        if (i % 5 === 0) { // Casillas de ubicación
            const locationIndex = Math.floor(i / 5);
            if (locationIndex < locations.length) {
                const location = locations[locationIndex];
                cell.classList.add('location');
                cell.dataset.locationId = location.id;
                
                const iconEl = document.createElement('div');
                iconEl.className = 'cell-icon';
                iconEl.textContent = location.icon;
                
                const nameEl = document.createElement('div');
                nameEl.className = 'cell-name';
                nameEl.textContent = location.name;
                
                cell.appendChild(iconEl);
                cell.appendChild(nameEl);
            }
        } else if (i % 3 === 0) { // Casillas de pregunta
            cell.classList.add('question');
            
            const iconEl = document.createElement('div');
            iconEl.className = 'cell-icon';
            iconEl.textContent = '❓';
            
            const nameEl = document.createElement('div');
            nameEl.className = 'cell-name';
            nameEl.textContent = 'Pregunta';
            
            cell.appendChild(iconEl);
            cell.appendChild(nameEl);
        } else if (i % 4 === 0) { // Casillas de penitencia
            cell.classList.add('penalty');
            
            const iconEl = document.createElement('div');
            iconEl.className = 'cell-icon';
            iconEl.textContent = '😅';
            
            const nameEl = document.createElement('div');
            nameEl.className = 'cell-name';
            nameEl.textContent = 'Penitencia';
            
            cell.appendChild(iconEl);
            cell.appendChild(nameEl);
        } else { // Casillas normales
            const iconEl = document.createElement('div');
            iconEl.className = 'cell-icon';
            iconEl.textContent = '🏫';
            
            const nameEl = document.createElement('div');
            nameEl.className = 'cell-name';
            nameEl.textContent = 'Casilla ' + (i + 1);
            
            cell.appendChild(iconEl);
            cell.appendChild(nameEl);
        }
        
        // Contenedor para las fichas de los jugadores
        const tokensContainer = document.createElement('div');
        tokensContainer.className = 'player-tokens';
        tokensContainer.dataset.cellIndex = i;
        cell.appendChild(tokensContainer);
        
        // Evento para adivinar la ubicación secreta
        cell.addEventListener('click', () => {
            if (gameStarted && players[currentPlayerIndex].canGuess) {
                if (cell.classList.contains('location')) {
                    openGuessModal(cell.dataset.locationId);
                } else {
                    alert('Solo puedes adivinar en casillas de ubicación.');
                }
            }
        });
        
        gameBoardEl.appendChild(cell);
    }
}

// Tirar el dado
function rollDice() {
    if (!gameStarted) return;
    
    rollDiceBtn.disabled = true;
    const result = Math.floor(Math.random() * 6) + 1;
    diceResultEl.textContent = result;
    
    // Mover al jugador actual
    movePlayer(result);
}

// Mover al jugador
function movePlayer(steps) {
    const player = players[currentPlayerIndex];
    const oldPosition = player.position;
    
    // Eliminar la ficha de la posición anterior
    const oldTokensContainer = document.querySelector(`.player-tokens[data-cell-index="${oldPosition}"]`);
    if (oldTokensContainer) {
        const oldToken = oldTokensContainer.querySelector(`.board-token[data-player-index="${currentPlayerIndex}"]`);
        if (oldToken) {
            oldTokensContainer.removeChild(oldToken);
        }
    }
    
    // Calcular nueva posición
    player.position = (player.position + steps) % 25;
    
    // Agregar la ficha a la nueva posición
    const newTokensContainer = document.querySelector(`.player-tokens[data-cell-index="${player.position}"]`);
    if (newTokensContainer) {
        const token = document.createElement('div');
        token.className = 'board-token';
        token.style.backgroundColor = player.color;
        token.dataset.playerIndex = currentPlayerIndex;
        newTokensContainer.appendChild(token);
    }
    
    // Verificar el tipo de casilla
    const cell = document.querySelector(`.board-cell[data-index="${player.position}"]`);
    
    if (cell.classList.contains('question')) {
        // Abrir modal de pregunta
        openQuestionModal();
    } else if (cell.classList.contains('penalty')) {
        // Abrir modal de penitencia
        openPenaltyModal();
    } else if (cell.classList.contains('location')) {
        // Permitir adivinar
        player.canGuess = true;
        gameMessageEl.textContent = `${player.name}, puedes adivinar la ubicación secreta o pasar tu turno.`;
        setTimeout(() => {
            rollDiceBtn.disabled = false;
        }, 1000);
    } else {
        // Pasar al siguiente jugador
        setTimeout(() => {
            nextPlayer();
        }, 1000);
    }
}

// Abrir modal de pregunta
function openQuestionModal() {
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    questionTextEl.textContent = randomQuestion.question;
    answerInputEl.value = '';
    questionModal.style.display = 'flex';
    
    // Guardar la respuesta correcta en el botón para verificarla después
    submitAnswerBtn.dataset.correctAnswer = randomQuestion.answer.toLowerCase();
    
    // Enfocar el campo de respuesta
    setTimeout(() => {
        answerInputEl.focus();
    }, 100);
}

// Verificar respuesta
function checkAnswer() {
    const userAnswer = answerInputEl.value.trim().toLowerCase();
    const correctAnswer = submitAnswerBtn.dataset.correctAnswer;
    
    questionModal.style.display = 'none';
    
    if (userAnswer === correctAnswer) {
        gameMessageEl.textContent = '¡Respuesta correcta! Puedes adivinar la ubicación secreta.';
        players[currentPlayerIndex].canGuess = true;
        rollDiceBtn.disabled = false;
    } else {
        gameMessageEl.textContent = `Respuesta incorrecta. La respuesta correcta era: ${correctAnswer}. Turno del siguiente jugador.`;
        setTimeout(() => {
            nextPlayer();
        }, 2000);
    }
}

// Abrir modal de penitencia
function openPenaltyModal() {
    const randomPenalty = penalties[Math.floor(Math.random() * penalties.length)];
    penaltyTextEl.textContent = randomPenalty;
    penaltyModal.style.display = 'flex';
}

// Completar penitencia
function completePenalty() {
    penaltyModal.style.display = 'none';
    gameMessageEl.textContent = '¡Penitencia cumplida! Puedes adivinar la ubicación secreta.';
    players[currentPlayerIndex].canGuess = true;
    rollDiceBtn.disabled = false;
}

// Abrir modal para adivinar
function openGuessModal(locationId) {
    guessLocationSelect.value = locationId;
    guessModal.style.display = 'flex';
}

// Verificar adivinanza
function checkGuess() {
    const guessedLocation = guessLocationSelect.value;
    guessModal.style.display = 'none';
    
    if (guessedLocation === secretLocation) {
        // ¡Ganador!
        winnerTextEl.textContent = `¡${players[currentPlayerIndex].name} ha ganado el juego! La ubicación secreta era: ${locations.find(loc => loc.id === secretLocation).name}.`;
        winnerModal.style.display = 'flex';
    } else {
        gameMessageEl.textContent = `Adivinanza incorrecta. La ubicación ${locations.find(loc => loc.id === guessedLocation).name} no es la ubicación secreta. Turno del siguiente jugador.`;
        setTimeout(() => {
            nextPlayer();
        }, 2000);
    }
}

// Pasar al siguiente jugador
function nextPlayer() {
    players[currentPlayerIndex].canGuess = false;
    currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
    gameMessageEl.textContent = `Turno de ${players[currentPlayerIndex].name}. Tira el dado.`;
    rollDiceBtn.disabled = false;
    renderPlayersList();
}

// Reiniciar el juego
function resetGame() {
    players = [];
    currentPlayerIndex = 0;
    gameStarted = false;
    secretLocation = '';
    
    // Reiniciar elementos de la interfaz
    playersListEl.innerHTML = '';
    gameBoardEl.innerHTML = '';
    diceResultEl.textContent = '0';
    gameMessageEl.textContent = 'Agrega al menos 4 jugadores para comenzar.';
    
    // Habilitar controles de inicio
    startGameBtn.disabled = true;
    rollDiceBtn.disabled = true;
    addPlayerBtn.disabled = false;
    playerNameInput.disabled = false;
    playerColorSelect.disabled = false;
    
    // Mostrar nuevamente la sección de respuestas
    answersContainer.style.display = 'grid';
    toggleAnswersBtn.textContent = 'Ocultar respuestas';
    
    // Cerrar modales
    winnerModal.style.display = 'none';
}

// Iniciar la aplicación
document.addEventListener('DOMContentLoaded', init);