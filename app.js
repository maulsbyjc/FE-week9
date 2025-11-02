// Global instance of the game
let warGame;
const playButton = document.getElementById('play-button');
const messageArea = document.getElementById('message-area');

// Utility function to generate the card HTML (for visualization)
function renderCard(card, slotId) {
    const slot = document.getElementById(slotId);
    if (!card) {
        slot.innerHTML = '<div class="empty-card">Deck Empty</div>';
        return;
    }
    // A simplified way to display the card using its properties
    slot.innerHTML = `
        <div class="card ${card.suit.toLowerCase().split(' ')[0]}">
            <span class="rank">${card.name}</span>
            <span class="suit">${card.suit.split(' ')[1]}</span>
        </div>
    `;
}

// Function to update the score display
function updateScores() {
    document.getElementById('player1-score').textContent = warGame.player1.score;
    document.getElementById('player2-score').textContent = warGame.player2.score;
}

// The core function called when the button is clicked
function playNextRound() {
    const roundState = warGame.playRound();

    if (roundState === null) {
        // Game Over condition
        playButton.disabled = true;
        const finalResult = warGame.getWinner();
        messageArea.textContent = `*** GAME OVER *** ${finalResult.message}`;
        return;
    }

    // 1. Render the cards played in this round
    renderCard(roundState.card1, 'card1-slot');
    renderCard(roundState.card2, 'card2-slot');

    // 2. Update the message area with the round result
    messageArea.textContent = roundState.message;

    // 3. Update the scoreboard
    updateScores();
}

// Initialization function
function setupGame() {
    warGame = new Game("Player 1", "Player 2");
    warGame.setup(); // Deals the cards

    // Initial score and card display
    updateScores();
    renderCard(null, 'card1-slot'); // Show empty slots
    renderCard(null, 'card2-slot');

    // Event listener for the button
    playButton.addEventListener('click', playNextRound);

    // Initial round message
    messageArea.textContent = `Game Ready. Total Rounds: ${warGame.numRounds}`;
}

// Start the game setup when the page loads
window.onload = setupGame;