var life=document.getElementById("life");
var display=document.getElementById("display");
var chance=3;
var greet=document.getElementById("welcome")
life.textContent=chance;

function guess(){
    let value=document.getElementById("value").value;
    let Random=Math.floor(Math.random()*10);
    console.log(value);
    console.log(Random);
    life.textContent=chance;
    greet.textContent="";

    if(chance>1){

        if(Number(value)===Random){
            display.textContent="It's "+ Random + " that's a correct guess!!";
            console.log("hello");
        }

        else {
            --chance;
            life.textContent=chance;
            display.textContent="it's not "+ value + ", it's "+ Random + ", try again!!";
            console.log(chance);
        }
    }

    else{
        greet.textContent="Restart the game!";
        display.textContent="Game over";
        console.log = function() {};
        return;
    }
}


