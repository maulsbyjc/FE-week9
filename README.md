# WAR Game (2-Player, Automated)

This project implements an automated version of the classic card game **WAR** using Node.js.  
The game logs each round to the console and declares the winner at the end.  
Includes **Mocha/Chai** unit tests (extra credit).

## Requirements Met
- Deal 26 cards to each of 2 players
- Iterate through turns automatically (no user input)
- Higher card gets 1 point; ties give 0 points
- Log turns, cards, points, final winner
- Includes `.gitignore` with `node_modules`
- Extra credit: Mocha/Chai unit tests

## Setup & Run
```bash
# 1) Install dependencies
npm install

# 2) Run the game
npm start

# 3) Run tests (extra credit)
npm test