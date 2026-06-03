const getUserChoice = (userInput) => {
  userInput = userInput.toLowerCase();
  if (userInput === 'rock') {
    return userInput;
  } else if (userInput === 'paper') {
    return userInput;
  } else if (userInput === 'scissors') {
    return userInput;
  } else {
    console.log('Error');
  }
}

const userInput = 'paper';
console.log(getUserChoice(userInput));

function getComputerChoice() {
  const randomNumber = Math.floor(Math.random() * 3);
  if (randomNumber === 0) {
    return 'rock';
  } else if (randomNumber === 1) {
    return 'paper';
  } else {
    return 'scissors';
  }
}

const randomNumber = 2;
console.log(getComputerChoice(randomNumber));

function determineWinner(userChoice, computerChoice) {
  if (userChoice === computerChoice) {
    return 'It was a tie!';
  }
  if (userChoice === 'rock') {
    if (computerChoice === 'scissors') {
      return 'user won';
    } else {
      return 'computer won';
    }
  } else if (userChoice === 'paper') {
    if (computerChoice === 'rock') {
      return 'user won';
    } else {
      return 'computer won';
    }
  } else if (userChoice === 'scissors') {
    if (computerChoice === 'paper') {
      return 'user won';
    } else {
      return 'computer won';
    }
  }
}

function playGame() {
  let userChoice = getUserChoice('rock', 'paper', 'scissors');
  let computerChoice = getComputerChoice();
  console.log(determineWinner(userChoice, computerChoice));
}

playGame();
