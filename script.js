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

// Elementos de la sección de instrucciones
const instructionsSection = document.getElementById('instructions-section');
const toggleInstructionsBtn = document.getElementById('toggle-instructions-btn');
const twoPlayersBtn = document.getElementById('two-players-btn');
const threePlayersBtn = document.getElementById('three-players-btn');
const fourPlayersBtn = document.getElementById('four-players-btn');
const tryAgainBtn = document.createElement('button');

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
let usedQuestions = [];
let requiredPlayerCount = 0;

// Lugares del tablero
const locations = [
    { id: 'biblioteca', name: 'Biblioteca', icon: '📚' },
    { id: 'patio', name: 'Patio Central', icon: '🏞️' },
    { id: 'cancha4', name: 'Cancha #4', icon: '⚽' },
    { id: 'estadio', name: 'Estadio', icon: '🏟️' },
    { id: 'piscina', name: 'Piscina', icon: '🏊' },
    { id: 'canchasCemento', name: 'Canchas de Cemento', icon: '🏀' },
    { id: 'canchaCubierta', name: 'Cancha Cubierta', icon: '🏐' },
    { id: 'cafeteria', name: 'Cafetería', icon: '☕' },
    { id: 'salonComedor', name: 'Salón Comedor', icon: '🍽️' },
    { id: 'bosque', name: 'Bosque', icon: '🌳' }
];

// Preguntas sobre la Escuela Normal Superior de Pasto
const questions = [
    {
        question: '¿Qué cancha queda más cerca del bosque?',
        answer: 'La cancha número 4'
    },
    {
        question: '¿Es cerca de donde queda la piscina?',
        answer: 'Sí'
    },
    {
        question: '¿Hay libros?',
        answer: 'Sí'
    },
    {
        question: '¿Es una cancha grande?',
        answer: 'Sí'
    },
    {
        question: '¿Es una cancha pavimentada?',
        answer: 'Sí'
    },
    {
        question: '¿Se puede comer en ese lugar?',
        answer: 'Sí'
    },
    {
        question: '¿Ocurren eventos importantes?',
        answer: 'Sí'
    },
    {
        question: '¿Queda cerca de coordinación?',
        answer: 'Sí'
    },
    {
        question: '¿Para qué deporte se utiliza más?',
        answer: 'Depende de la cancha elegida'
    },
    {
        question: '¿Tiene animales cerca?',
        answer: 'Sí'
    }
];

// Penitencias divertidas para realizar en el salón de clases
const penalties = [
    'Canta una canción de 30 segundos en voz alta',
    'Haz 10 sentadillas',
    'Dile un cumplido a tu compañero de la izquierda',
    'Imita a tu profesor de la forma más divertida posible',
    'Cuenta un chiste'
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
    toggleInstructionsBtn.addEventListener('click', toggleInstructions);
    twoPlayersBtn.addEventListener('click', () => setPlayerCount(2));
    threePlayersBtn.addEventListener('click', () => setPlayerCount(3));
    fourPlayersBtn.addEventListener('click', () => setPlayerCount(4));
    tryAgainBtn.addEventListener('click', () => {
         answerInputEl.value = '';
         answerInputEl.focus();
     });
    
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

// Mostrar u ocultar la sección de instrucciones
function toggleInstructions() {
    const instructionsContent = instructionsSection.querySelector('.instructions-content');
    if (instructionsContent.style.display === 'none') {
        instructionsContent.style.display = 'block';
        toggleInstructionsBtn.textContent = 'Ocultar instrucciones';
    } else {
        instructionsContent.style.display = 'none';
        toggleInstructionsBtn.textContent = 'Mostrar instrucciones';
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
    
    // Habilitar el botón de inicio cuando hay entre 2 y 4 jugadores
    if (requiredPlayerCount > 0 && players.length === requiredPlayerCount) {
        startGameBtn.disabled = false;
        gameMessageEl.textContent = '¡Listo para comenzar! Presiona "Iniciar Juego".';
    } else if (requiredPlayerCount === 0 && players.length >= 2 && players.length <= 4) {
        startGameBtn.disabled = false;
        gameMessageEl.textContent = '¡Listo para comenzar! Presiona "Iniciar Juego".';
    } else if (players.length > 4) {
        gameMessageEl.textContent = 'Has alcanzado el máximo de 4 jugadores.';
        addPlayerBtn.disabled = true;
    } else {
        gameMessageEl.textContent = `Agrega ${Math.max(2, requiredPlayerCount) - players.length} jugador(es) más para comenzar.`;
    }
}

// Función para configurar el número de jugadores
function setPlayerCount(count) {
    requiredPlayerCount = count;
    
    // Resetear la lista de jugadores
    players = [];
    renderPlayersList();
    
    // Actualizar los botones
    twoPlayersBtn.classList.remove('active');
    threePlayersBtn.classList.remove('active');
    fourPlayersBtn.classList.remove('active');
    
    if (count === 2) twoPlayersBtn.classList.add('active');
    if (count === 3) threePlayersBtn.classList.add('active');
    if (count === 4) fourPlayersBtn.classList.add('active');
    
    // Actualizar el estado del botón de inicio
    startGameBtn.disabled = true;
    
    // Mostrar mensaje
    gameMessageEl.textContent = `Agrega ${count} jugadores para comenzar`;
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
    if (requiredPlayerCount > 0 && players.length !== requiredPlayerCount) {
        alert(`Se necesitan exactamente ${requiredPlayerCount} jugadores para comenzar`);
        return;
    } else if (requiredPlayerCount === 0 && players.length < 2) {
        alert('Se necesitan al menos 2 jugadores para comenzar');
        return;
    }
    
    gameStarted = true;
    rollDiceBtn.disabled = false;
    startGameBtn.disabled = true;
    addPlayerBtn.disabled = true;
    playerNameInput.disabled = true;
    playerColorSelect.disabled = true;
    
    // Ocultar la sección de respuestas al iniciar el juego
    answersContainer.style.display = 'none';
    toggleAnswersBtn.textContent = 'Mostrar respuestas';
    
    // Ocultar la sección de instrucciones
    const instructionsContent = instructionsSection.querySelector('.instructions-content');
    if (instructionsContent) {
        instructionsContent.style.display = 'none';
        toggleInstructionsBtn.textContent = 'Mostrar instrucciones';
    }
    
    // Seleccionar una ubicación secreta aleatoria
    secretLocation = locations[Math.floor(Math.random() * locations.length)].id;
    console.log('Ubicación secreta:', secretLocation); // Para depuración
    
    // Reiniciar preguntas usadas
    usedQuestions = [];
    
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
    
    // Animación del dado
    diceResultEl.style.transform = 'scale(1.2) rotate(360deg)';
    diceResultEl.style.background = 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)';
    
    // Simular el lanzamiento del dado con animación
    let counter = 0;
    const diceAnimation = setInterval(() => {
        diceResultEl.textContent = Math.floor(Math.random() * 6) + 1;
        counter++;
        
        if (counter > 10) {
            clearInterval(diceAnimation);
            const result = Math.floor(Math.random() * 6) + 1;
            diceResultEl.textContent = result;
            
            // Restaurar estilo del dado
            setTimeout(() => {
                diceResultEl.style.transform = 'scale(1) rotate(0deg)';
                diceResultEl.style.background = 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)';
            }, 500);
            
            // Mover al jugador actual
            setTimeout(() => {
                movePlayer(result);
            }, 800);
        }
    }, 100);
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
    
    // Verificar si el jugador llegó a la casilla 25 (ganador por posición)
    if (player.position === 24) { // Casilla 25 (índice 24)
        winnerTextEl.textContent = `¡${player.name} ha ganado llegando a la casilla 25!`;
        winnerModal.style.display = 'flex';
        return;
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
        gameMessageEl.textContent = `${player.name}, puedes adivinar la ubicación secreta haciendo clic en esta casilla o pasar tu turno.`;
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
    // Filtrar preguntas que no se han usado aún
    const availableQuestions = questions.filter(q => !usedQuestions.includes(q.question));
    
    // Si todas las preguntas ya se usaron, reiniciar
    if (availableQuestions.length === 0) {
        usedQuestions = [];
    }
    
    // Seleccionar una pregunta aleatoria de las disponibles
    const randomIndex = Math.floor(Math.random() * (availableQuestions.length || questions.length));
    const randomQuestion = availableQuestions.length ? availableQuestions[randomIndex] : questions[randomIndex];
    
    // Marcar la pregunta como usada
    if (!usedQuestions.includes(randomQuestion.question)) {
        usedQuestions.push(randomQuestion.question);
    }
    
    questionTextEl.textContent = randomQuestion.question;
    answerInputEl.value = '';
    questionModal.style.display = 'flex';
    
    // Restaurar el estilo y texto del botón
    submitAnswerBtn.textContent = 'Responder';
    submitAnswerBtn.style.background = 'linear-gradient(135deg, #4a6ea9 0%, #357abd 100%)';
    
    // Guardar la respuesta correcta en el botón para verificarla después
    submitAnswerBtn.dataset.correctAnswer = randomQuestion.answer.toLowerCase();
    
    // Eliminar el botón de intentar otra vez si existe
    if (questionModal.contains(tryAgainBtn)) {
        questionModal.querySelector('.modal-content').removeChild(tryAgainBtn);
    }
    
    // Enfocar el campo de respuesta
    setTimeout(() => {
        answerInputEl.focus();
    }, 100);
}

// Verificar respuesta
function checkAnswer() {
    const userAnswer = answerInputEl.value.trim().toLowerCase();
    const correctAnswer = submitAnswerBtn.dataset.correctAnswer;
    
    // Validar que la respuesta no esté vacía
    if (!userAnswer || userAnswer === '') {
        alert('Por favor, ingresa una respuesta antes de continuar.');
        answerInputEl.focus();
        return;
    }
    
    // Mejorar la verificación de respuestas
    const isCorrect = userAnswer === correctAnswer || 
                     (userAnswer.length > 0 && userAnswer.includes(correctAnswer.toLowerCase())) ||
                     (userAnswer.length > 0 && correctAnswer.includes(userAnswer)) ||
                     (correctAnswer === 'sí' && (userAnswer === 'si' || userAnswer === 'yes')) ||
                     (correctAnswer === 'la cancha número 4' && (userAnswer.includes('cancha 4') || userAnswer.includes('4'))) ||
                     (correctAnswer === 'depende de la cancha elegida' && userAnswer.includes('depende'));
    
    if (isCorrect) {
        // Efecto visual de respuesta correcta
        submitAnswerBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';
        submitAnswerBtn.textContent = '¡Correcto! ✓';
        
        setTimeout(() => {
            questionModal.style.display = 'none';
            gameMessageEl.textContent = '✅ ¡Respuesta correcta! Puedes adivinar la ubicación secreta.';
            gameMessageEl.style.color = '#28a745';
            players[currentPlayerIndex].canGuess = true;
            rollDiceBtn.disabled = false;
            
            // Restaurar color del mensaje después de un tiempo
            setTimeout(() => {
                gameMessageEl.style.color = '#333';
            }, 3000);
        }, 1000);
    } else {
        // Mostrar botón para intentar de nuevo
        if (!questionModal.contains(tryAgainBtn)) {
            tryAgainBtn.textContent = 'Inténtalo otra vez';
            tryAgainBtn.className = 'try-again-btn';
            tryAgainBtn.style.marginTop = '10px';
            tryAgainBtn.style.padding = '8px 16px';
            tryAgainBtn.style.backgroundColor = '#dc3545';
            tryAgainBtn.style.color = 'white';
            tryAgainBtn.style.border = 'none';
            tryAgainBtn.style.borderRadius = '4px';
            tryAgainBtn.style.cursor = 'pointer';
            
            const modalContent = questionModal.querySelector('.modal-content');
            modalContent.appendChild(tryAgainBtn);
        }
        
        gameMessageEl.textContent = 'Respuesta incorrecta. Intenta de nuevo.';
        answerInputEl.value = '';
        answerInputEl.focus();
    }
}

// Abrir modal de penitencia
function openPenaltyModal() {
    const randomPenalty = penalties[Math.floor(Math.random() * penalties.length)];
    penaltyTextEl.textContent = randomPenalty;
    penaltyModal.style.display = 'flex';
    
    // Restaurar el estilo y texto del botón
    completePenaltyBtn.textContent = 'Completado';
    completePenaltyBtn.style.background = 'linear-gradient(135deg, #4a6ea9 0%, #357abd 100%)';
}

// Completar penitencia
function completePenalty() {
    // Efecto visual de penitencia completada
    completePenaltyBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';
    completePenaltyBtn.textContent = '¡Completado! ✓';
    
    setTimeout(() => {
        penaltyModal.style.display = 'none';
        gameMessageEl.textContent = '😅 ¡Penitencia cumplida! Puedes adivinar la ubicación secreta.';
        gameMessageEl.style.color = '#28a745';
        players[currentPlayerIndex].canGuess = true;
        rollDiceBtn.disabled = false;
        
        // Restaurar color del mensaje después de un tiempo
        setTimeout(() => {
            gameMessageEl.style.color = '#333';
        }, 3000);
    }, 1000);
}

// Abrir modal para adivinar
function openGuessModal(locationId) {
    guessLocationSelect.value = locationId;
    guessModal.style.display = 'flex';
}

// Verificar adivinanza
function checkGuess() {
    const guessedLocation = guessLocationSelect.value;
    
    if (!guessedLocation) {
        alert('Por favor, selecciona una ubicación.');
        return;
    }
    
    guessModal.style.display = 'none';
    
    // Efecto visual de suspense
    gameMessageEl.textContent = 'Verificando tu adivinanza...';
    gameMessageEl.style.color = '#ffa500';
    
    setTimeout(() => {
        if (guessedLocation === secretLocation) {
            // ¡Ganador!
            gameMessageEl.style.color = '#28a745';
            winnerTextEl.innerHTML = `
                <div style="font-size: 2rem; margin-bottom: 20px;">🎉</div>
                <div>¡${players[currentPlayerIndex].name} ha ganado el juego!</div>
                <div style="margin-top: 15px; font-size: 1.1rem;">La ubicación secreta era: <strong>${locations.find(loc => loc.id === secretLocation).name}</strong></div>
                <div style="margin-top: 10px; font-size: 0.9rem; color: #6c757d;">¡Felicidades por tu excelente deducción!</div>
            `;
            winnerModal.style.display = 'flex';
            
            // Efecto de confeti simulado
            document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%), radial-gradient(circle at 20% 80%, #ffd700 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ff6b6b 0%, transparent 50%)';
            
        } else {
            gameMessageEl.style.color = '#dc3545';
            const guessedLocationName = locations.find(loc => loc.id === guessedLocation)?.name || 'Ubicación desconocida';
            gameMessageEl.textContent = `❌ Adivinanza incorrecta. ${guessedLocationName} no es la ubicación secreta. Turno del siguiente jugador.`;
            setTimeout(() => {
                gameMessageEl.style.color = '#333';
                nextPlayer();
            }, 3000);
        }
    }, 1500);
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
    usedQuestions = [];
    requiredPlayerCount = 0;
    
    // Reiniciar elementos de la interfaz
    playersListEl.innerHTML = '';
    gameBoardEl.innerHTML = '';
    diceResultEl.textContent = '0';
    gameMessageEl.textContent = 'Selecciona el número de jugadores para comenzar.';
    gameMessageEl.style.color = '#333';
    
    // Restaurar fondo original
    document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    
    // Restaurar estilo del dado
    diceResultEl.style.transform = 'scale(1) rotate(0deg)';
    diceResultEl.style.background = 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)';
    
    // Habilitar controles de inicio
    startGameBtn.disabled = true;
    rollDiceBtn.disabled = true;
    addPlayerBtn.disabled = false;
    playerNameInput.disabled = false;
    playerColorSelect.disabled = false;
    
    // Mostrar nuevamente la sección de respuestas e instrucciones
    answersContainer.style.display = 'grid';
    toggleAnswersBtn.textContent = 'Ocultar respuestas';
    
    const instructionsContent = instructionsSection.querySelector('.instructions-content');
    if (instructionsContent) {
        instructionsContent.style.display = 'block';
        toggleInstructionsBtn.textContent = 'Ocultar instrucciones';
    }
    
    // Resetear los botones de selección de jugadores
    twoPlayersBtn.classList.remove('active');
    threePlayersBtn.classList.remove('active');
    fourPlayersBtn.classList.remove('active');
    
    // Cerrar modales
    winnerModal.style.display = 'none';
    questionModal.style.display = 'none';
    penaltyModal.style.display = 'none';
    guessModal.style.display = 'none';
}

// Iniciar la aplicación
document.addEventListener('DOMContentLoaded', init);