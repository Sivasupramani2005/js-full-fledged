//curryying functions
// self invoked functions
//closure functions


// uncurring functions
 
// function add(a,b,c){
//     console.log(a+b+c);
// }
// add(1,2,3)

function add(a){
    return function(b){
        return function(c){
            console.log(a+b+c)
        }
    }
}
add(10)(15)(15);



function createCounter() {
  let count = 0; 

  return function() {
    count++; 
    return count;
  };
}


const myCounter = createCounter();ds


console.log(myCounter()); 
console.log(myCounter()); 
console.log(myCounter()); 


// const anotherCounter = createCounter();
// console.log(anotherCounter()) 