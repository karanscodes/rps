function getComputerChoice(){
    let num = 3 * Math.random();
    if(num >= 0 && num < 1) return 'rock';
    if(num >= 1 && num < 2) return 'paper';
    return 'scissors';
}

function getHumanChoice(){
    let input = prompt("Rock, Paper or Scissors?: ").toLowerCase();

    // if they enter anything else, we'll prompt them to enter a correct input
    if(input === 'rock' || input === 'scissors' || input === 'paper') return input;
    else{
        alert("Enter a valid choice!");
        return getHumanChoice();
    }
}

function playRound(humanChoice, computerChoice, score){
    const beats = {
        'rock' : 'scissors',
        'paper' : 'rock',
        'scissors': 'paper'
    };

    if(humanChoice === computerChoice){
        console.log("It's a Tie! let's try that again.\n")
    }
    else{
        if(beats[humanChoice] === computerChoice){
            console.log(`'${humanChoice}' beats '${computerChoice}', 1 point to user.`);
            score.human++;
        }
        else{
            console.log(`'${computerChoice}' beats '${humanChoice}', 1 point to computer.`);
            score.computer++;
        }
    }
    if(score.human !== 3 && score.computer !== 3){
    console.log(`\nScores\nUser : ${score.human}\nComputer : ${score.computer}\n\n`);
    }
}

function playGame(){
    alert('First to 3 points win!');

    let score = {
    human : 0,
    computer : 0
    }

    // loop the number of rounds in the game
    while(score.human !== 3 && score.computer !== 3){
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    console.log(`computer chooses ${computerChoice}`);
    playRound(humanChoice, computerChoice, score);
    }
    console.log(`That's all!\nFinal Scores\nUser : ${score.human}\nComputer : ${score.computer}`)
    if(score.human > score.computer){
        console.log("You win!");
    }
    else{
        console.log("Computer Wins!");
    }
}

playGame();