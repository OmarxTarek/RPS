let playerScore = 0;
let computerScore = 0;
let gameMode = 'computer';
let player1Choice = null;
const WINNING_SCORE = 3;

function showMenu() {
    document.getElementById('mainMenu').style.display = 'block';
    document.getElementById('modeSelection').style.display = 'none';
    document.getElementById('aboutSection').style.display = 'none';
    document.getElementById('rulesSection').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'none';
}

function showModeSelection() {
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('modeSelection').style.display = 'block';
    document.getElementById('aboutSection').style.display = 'none';
    document.getElementById('rulesSection').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'none';
}

function showAbout() {
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('modeSelection').style.display = 'none';
    document.getElementById('aboutSection').style.display = 'block';
    document.getElementById('rulesSection').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'none';
}

function showRules() {
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('modeSelection').style.display = 'none';
    document.getElementById('aboutSection').style.display = 'none';
    document.getElementById('rulesSection').style.display = 'block';
    document.getElementById('gameContainer').style.display = 'none';
}

function startGame(mode) {
    gameMode = mode;
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('modeSelection').style.display = 'none';
    document.getElementById('aboutSection').style.display = 'none';
    document.getElementById('rulesSection').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'block';

    if (mode === 'player') {
        document.getElementById('player1Label').textContent = 'Player 1';
        document.getElementById('player2Label').textContent = 'Player 2';
        document.getElementById('winner').textContent = 'Player 1: Choose your move!';
    } else {
        document.getElementById('player1Label').textContent = 'Player';
        document.getElementById('player2Label').textContent = 'Computer';
        document.getElementById('winner').textContent = 'Choose your move!';
    }

    player1Choice = null;
    resetGame();
}

function backToMenu() {
    showMenu();
    resetGame();
}

function playGame(playerChoice) {
    if (gameMode === 'computer') {
        const choices = ['rock', 'paper', 'scissors'];
        const computerChoice = choices[Math.floor(Math.random() * 3)];

        document.getElementById('playerChoice').textContent = `You chose: ${playerChoice}`;
        document.getElementById('computerChoice').textContent = `Computer chose: ${computerChoice}`;

        const result = getWinner(playerChoice, computerChoice);

        if (result === 'player') {
            playerScore++;
            document.getElementById('playerScore').textContent = playerScore;

            if (playerScore === WINNING_SCORE) {
                document.getElementById('winner').textContent = '🏆 YOU WIN THE MATCH! 🏆';
                disableButtons();
            } else {
                document.getElementById('winner').textContent = `🎉 You Win! (${playerScore}/${WINNING_SCORE})`;
            }
        } else if (result === 'computer') {
            computerScore++;
            document.getElementById('computerScore').textContent = computerScore;

            if (computerScore === WINNING_SCORE) {
                document.getElementById('winner').textContent = '💀 COMPUTER WINS THE MATCH! 💀';
                disableButtons();
            } else {
                document.getElementById('winner').textContent = `😢 Computer Wins! (${computerScore}/${WINNING_SCORE})`;
            }
        } else {
            document.getElementById('winner').textContent = "🤝 It's a Tie!";
        }
    } else {
        if (player1Choice === null) {
            player1Choice = playerChoice;
            document.getElementById('playerChoice').textContent = `Player 1 chose: ${playerChoice}`;
            document.getElementById('computerChoice').textContent = `Player 2: Choose your move!`;
            document.getElementById('winner').textContent = 'Player 2: Choose your move!';
        } else {
            const player2Choice = playerChoice;
            document.getElementById('computerChoice').textContent = `Player 2 chose: ${player2Choice}`;

            const result = getWinner(player1Choice, player2Choice);

            if (result === 'player') {
                playerScore++;
                document.getElementById('playerScore').textContent = playerScore;

                if (playerScore === WINNING_SCORE) {
                    document.getElementById('winner').textContent = '🏆 PLAYER 1 WINS THE MATCH! 🏆';
                    disableButtons();
                } else {
                    document.getElementById('winner').textContent = `🎉 Player 1 Wins! (${playerScore}/${WINNING_SCORE})`;
                }
            } else if (result === 'computer') {
                computerScore++;
                document.getElementById('computerScore').textContent = computerScore;

                if (computerScore === WINNING_SCORE) {
                    document.getElementById('winner').textContent = '🏆 PLAYER 2 WINS THE MATCH! 🏆';
                    disableButtons();
                } else {
                    document.getElementById('winner').textContent = `🎉 Player 2 Wins! (${computerScore}/${WINNING_SCORE})`;
                }
            } else {
                document.getElementById('winner').textContent = "🤝 It's a Tie!";
            }

            player1Choice = null;
        }
    }
}

function getWinner(player, computer) {
    if (player === computer) {
        return 'tie';
    }

    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'player';
    }

    return 'computer';
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    document.getElementById('playerScore').textContent = '0';
    document.getElementById('computerScore').textContent = '0';
    document.getElementById('playerChoice').textContent = 'You chose: -';
    document.getElementById('computerChoice').textContent = 'Computer chose: -';
    document.getElementById('winner').textContent = 'Choose your move!';
    enableButtons();
}

function disableButtons() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => btn.disabled = true);
}

function enableButtons() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => btn.disabled = false);
}