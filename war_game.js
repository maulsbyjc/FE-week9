/**
 * =====================================
 * Core Game Classes
 * =====================================
 */

// Card Class: Defines the properties of a single card.
class Card {
    // Constructor initializes the card's functional value (rank) and its UI elements (suit/name).
    constructor(rank, suit, name) {
        this.rank = rank;   // Numeric value (2-14) for game logic comparison
        this.suit = suit;   // Suit string/symbol for UI display (e.g., "Hearts ❤️")
        this.name = name;   // Card face name for UI display (e.g., "Ace")
    }

    // Method to describe the card, useful for console output or a UI alt-text.
    describe() {
        return `${this.name} of ${this.suit}`;
    }
}

// Deck Class: Manages the collection of 52 cards.
class Deck {
    constructor() {
        this.cards = []; // Array to hold the Card objects
    }

    // Creates a standard 52-card deck and populates the cards array.
    createDeck() {
        const suits = ["Spades 🗡️", "Hearts ❤️", "Diamonds 💎", "Clubs 🍀"];
        // Ranks map: 2=2, ..., 10=10, 11=Jack, 12=Queen, 13=King, 14=Ace (highest)
        const ranks = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
        const names = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King', 'Ace'];

        // Nested loops to generate all 52 unique cards.
        for (let s = 0; s < suits.length; s++) {
            for (let r = 0; r < ranks.length; r++) {
                // Create a new Card object and store it.
                this.cards.push(new Card(ranks[r], suits[s], names[r]));
            }
        }
    }

    // Shuffles the deck using the Fisher-Yates algorithm for good randomness.
    shuffle() {
        console.log("Shuffling the deck...");
        let currentIndex = this.cards.length, randomIndex;

        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;

            // Swap: Destructuring assignment for a clean swap.
            [this.cards[currentIndex], this.cards[randomIndex]] = [
                this.cards[randomIndex], this.cards[currentIndex]];
        }
    }

    // Deals a specified count of cards from the top (beginning) of the deck.
    deal(count) {
        // splice(0, count) removes and returns the first 'count' elements.
        return this.cards.splice(0, count);
    }
}

// Player Class: Manages player-specific state (score, hand, name).
class Player {
    constructor(name) {
        this.name = name;
        this.hand = []; // Array of Card objects received from the deck
        this.score = 0;
    }

    // Method to play the top card from the hand.
    playCard() {
        // shift() removes the first card and returns it.
        return this.hand.shift(); 
    }

    // Method to increment the player's score.
    addPoint() {
        this.score++;
    }
}

/**
 * =====================================
 * Game Logic (Controller)
 * =====================================
 */

class Game {
    constructor(player1Name = "Player 1", player2Name = "Player 2") {
        this.deck = new Deck();
        this.player1 = new Player(player1Name);
        this.player2 = new Player(player2Name);
        this.players = [this.player1, this.player2];
        this.numRounds = 0; // Tracks the total number of rounds to play
        this.currentRound = 0; // Tracks the current round number
    }

    // Setup function handles deck creation and initial dealing.
    setup() {
        this.deck.createDeck();
        this.deck.shuffle();

        const totalCards = this.deck.cards.length;
        // Deals 26 cards (half the deck) to each player.
        this.player1.hand = this.deck.deal(totalCards / 2);
        this.player2.hand = this.deck.deal(totalCards / 2);
        this.numRounds = this.player1.hand.length; // 26 rounds
        this.currentRound = 0;

        console.log(`\n--- Game Setup ---`);
        console.log(`${this.player1.name} received ${this.player1.hand.length} cards.`);
        console.log(`${this.player2.name} received ${this.player2.hand.length} cards.`);
        console.log(`Total rounds to play: ${this.numRounds}`);
    }

    // Plays a single round of the game.
    // Front-end focus: This method returns the outcome data to be rendered.
    playRound() {
        if (this.currentRound >= this.numRounds) {
            return null; // Game is over
        }

        this.currentRound++;
        
        // 1. Players play a card.
        const card1 = this.player1.playCard();
        const card2 = this.player2.playCard();
        let winner = null;
        let message = "It's a tie! Zero points awarded.";

        // 2. Determine the winner and award points.
        if (card1.rank > card2.rank) {
            this.player1.addPoint();
            winner = this.player1;
            message = `${this.player1.name} wins the round!`;
        } else if (card2.rank > card1.rank) {
            this.player2.addPoint();
            winner = this.player2;
            message = `${this.player2.name} wins the round!`;
        } 
        // Note: Ties result in zero points for both Players (handled by 'else' case).

        // Return the round state for console logging (or front-end rendering).
        return {
            round: this.currentRound,
            card1: card1,
            card2: card2,
            winner: winner,
            message: message
        };
    }

    // Determines and returns the overall winner or tie state.
    getWinner() {
        const score1 = this.player1.score;
        const score2 = this.player2.score;

        if (score1 > score2) {
            return { winner: this.player1, message: `🎉 ${this.player1.name} wins the game!` };
        } else if (score2 > score1) {
            return { winner: this.player2, message: `🎉 ${this.player2.name} wins the game!` };
        } else {
            return { winner: null, message: "🤝 The game is a DRAW! 🤝" };
        }
    }
}

/**
 * =====================================
 * Game Execution (Main Function)
 * =====================================
 */

function runGame() {
    const warGame = new Game("Hero", "Villain"); // Instantiate the game
    warGame.setup(); // Initialize and deal cards

    console.log(`\n--- Game Start: ${warGame.numRounds} Rounds ---`);

    // Loop through all 26 rounds
    for (let i = 0; i < warGame.numRounds; i++) {
        const roundState = warGame.playRound();

        if (roundState) {
            // Console log the turn details as required.
            console.log(`\n--- Round ${roundState.round} ---`);
            console.log(`${warGame.player1.name} plays: ${roundState.card1.describe()}`);
            console.log(`${warGame.player2.name} plays: ${roundState.card2.describe()}`);
            console.log(roundState.message);
            console.log(`Current Score: ${warGame.player1.name}: ${warGame.player1.score} | ${warGame.player2.name}: ${warGame.player2.score}`);
        }
    }

    // Display the score and declare the winner.
    const finalResult = warGame.getWinner();
    
    console.log("\n====================================");
    console.log("           *** GAME OVER *** ");
    console.log("====================================");
    console.log(`${warGame.player1.name}'s final score: ${warGame.player1.score}`);
    console.log(`${warGame.player2.name}'s final score: ${warGame.player2.score}`);
    console.log("====================================");
    console.log(finalResult.message);
    console.log("====================================");
}

// Execute the game
runGame();


// Export the Player class for Unit Testing (using CommonJS module syntax).
module.exports = { Player };