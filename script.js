

    
    

    

function getComputerChoice() {
  const max = 3;
  const min = 1;
  let choice = Math.floor(Math.random() * 3) + 1;;

  if (choice === 3) {
    return "Rock";
  } else if (choice === 2) {
    return "Scissors";
  } else {
    return "Paper";
  }
}

function getHumanChoice() {
  let human = prompt("Rock, Paper or Scissors?");
  human = human.charAt(0).toUpperCase() + human.slice(1).toLowerCase();

  if (human === "Rock") {
    return "Rock";
  } else if (human === "Paper") {
    return "Paper";
  } else {
    return "Scissors";
  }
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanPick, computerPick) {
    if (humanPick === computerPick) {
      console.log("Tie, you both picked the same thing");
    } else if (humanPick === "Rock" && computerPick === "Scissors") {
      console.log("You win, rock beats scissors");
      humanScore++;
    } else if (humanPick === "Rock" && computerPick === "Paper") {
      console.log("You lose, paper beats rock");
      computerScore++;
    } else if (humanPick === "Paper" && computerPick === "Scissors") {
      console.log("You lose, scissors beats paper");
      computerScore++;
    } else if (humanPick === "Paper" && computerPick === "Rock") {
      console.log("You win, paper beats rock");
      humanScore++;
    } else if (humanPick === "Scissors" && computerPick === "Rock") {
      console.log("You lose, rock beats scissors");
      computerScore++;
    } else {
      console.log("You win, scissors beats paper");
      humanScore++;
    }
  }

  function playOneRound() {
    const humanPick = getHumanChoice();
    const computerPick = getComputerChoice();
    playRound(humanPick, computerPick);

    console.log(computerPick);
    console.log(humanPick);
    console.log(humanScore + " Your Score");
    console.log(computerScore + " Computer Score");
  }

  playOneRound();
  playOneRound();
  playOneRound();
  playOneRound();
  playOneRound();

  if (humanScore > computerScore) {
    console.log("Congrats, you won");
  } else if (computerScore > humanScore) {
    console.log("Better luck next time...");
  } else {
    console.log("Tie, try again");
  }
}

playGame();


