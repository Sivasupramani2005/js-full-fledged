// var globalScopedvar=10;
// var blockscope = 20;
// const blockscoped = 20;
// function myfunction(){
//  console.log(window.globalScopedvar);
//  console.log(window.blockscope);
//  console.log(window.blockscoped);
//  }
//  myfunction()

  
 
//Scope chain. 

var a=10;
let b=20;
const c=30; //globalvariable or global scope 

 function accessGlobalLocalVar(){
    var a=201;
    let b=200;
    const c=300; 
    function innerfunction(){

        var a =20;
        let b=80;
        const c=10;
        console.log(a+b+c) // local block and local variable in it
    }
    innerfunction()
    console.log(a+b+c);
 }
 accessGlobalLocalVar()

 console.log( a+b+c );