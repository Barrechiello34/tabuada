
function calcular(){
// variavies
const valornot = document.getElementById ("inpot").value;

const valoryes = parseFloat(valornot);

const rek = document.getElementById ("rek");


//primeira condição
if(valornot === "" || isNaN(valoryes) ){
    rek.innerHTML = "Este valor não é pika"
}

else

{ 
    // varaivel da a tabuada
    let tabuada = "";


    for(let i = 1 ; i <= 15 ; i ++) {
        let res = valoryes * i;

        tabuada += `${valoryes} x ${i} = ${res} <br>`;
        

    }
    rek.innerHTML = tabuada
    
}

//baiano 1 tem o valor do inpot
//baiano 2 tem valor do baiano 1
// cada vai ter sua verificação pois são de forma diferentes


















}

