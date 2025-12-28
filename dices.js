function diceRoll(){
    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    let result = [];
    let images = [];

    for(let i = 0; i < numOfDice; i++){
        const diceRoll = Math.floor(Math.random() * 6) + 1;
        result.push(diceRoll);
        images.push(`<img src="images/dice-six-faces-${diceRoll}.png">`);
    }

    diceResult.textContent = `ROLL: ${result.join(', ')}`;
    diceImages.innerHTML = `${images.join(' ')}`;
}