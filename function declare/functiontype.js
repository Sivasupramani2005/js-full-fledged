//Named functions
// Anonyms functions
// Arrow functions

//Named functions
 function add(Uname,salary){
    console.log(`named functions ${Uname}`)
 }
 add("shiva",45000)

 //Anonyms functions

 let shiva= function(a,b){
    return a*b
    // console.log("it is ananoyms Function");
}
console.log("it is anonyms function",shiva(30,20))

//Arrow functions

let arrow= (a,b)=>{
console.log("and the result of",(a*b))
}
arrow(20,30)

// Example 2
let fatArrow =name1=>console.log(name1);
fatArrow("Kiladi")

//example3

let returnarr= (fine1,fine2) =>{
    return fine1*fine2 
}
console.log(returnarr(100,20))


//High order function and call back function.

function function1(){
    console.log("It is high ordered function")
}

function function2(){
    console.log("it is call back function")
}

function1(function2())

// example2

function add1(callback, a, b) {
    console.log(a + b); 
    callback(20, 25);   
}

function subtract(num1, num2) {
    console.log(num1 - num2); 
}

add1(subtract, 10, 20);




