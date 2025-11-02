// Import the assert function from Chai
const assert = require('chai').assert;
// Import the Player class from the main game file.
// Assuming war_game.js is in the parent directory when running tests from a 'test' folder.
const { Player } = require('../war_game'); 

// Describe block for the Player class tests.
describe('Player Class Tests', () => {

    // Test case for the addPoint() method.
    describe('#addPoint()', () => {
        
        it('should correctly initialize a new player\'s score to 0', () => {
            // Setup: Create a new Player instance.
            const player = new Player('Init Test');
            
            // Assertion: The initial score must be 0.
            assert.equal(player.score, 0, 'New player\'s score should be 0 upon creation.');
        });
        
        it('should increment the player\'s score by 1 when called', () => {
            // Setup: Create a Player instance.
            const player = new Player('Point Scorer');
            
            // Initial check:
            assert.equal(player.score, 0, 'Score must be 0 initially.');
            
            // Action 1: Call the method.
            player.addPoint();
            // Assertion 1: Check if the score is 1.
            assert.equal(player.score, 1, 'Score should be 1 after the first call.');

            // Action 2: Call the method again.
            player.addPoint();
            // Assertion 2: Check if the score is 2.
            assert.equal(player.score, 2, 'Score should be 2 after the second call.');
        });
    });
});