document.getElementById('start').addEventListener("click",function() {
    document.getElementById('result').innerHTML=''
    let total= parseInt(document.getElementById("input").value )
    let current= 1;
    if(current<=total){

    while(current<=total){
        document.getElementById("result").innerHTML +=`<h1>lap ${current} is completed </h1>`
        current++
    }
  alert("you will won the match");
}

else{
document.getElementById('result').innerHTML ='you lose the game'

}
})
