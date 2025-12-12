// Conditional Statement 
// 1.if statement 
// 2.if-else statement
// 3.if-else-if statement
// 4.nested if-else statement
// 5.switich-statement
// 6.Ternary

// if statement 

/*
if(condition){
    {statement}
}
*/

let age=80;
if(age=>18)
{
    console.log("you are eligiblity")
}

// if-else.
 
/*
if(con){
(statement)
}
else{
    (statement)}

*/
let userage=17;
if(userage>=18)
{
    console.log("iam elgible")
}
else
{
    console.log("iam not eligible")
}

let psd=true
if(psd)
{
    console.log("welcome")
}
else
{
    console.log("please enter the passowrd")
}

// If-else-elif;

/*
if(cond){
   Statement}
   else if(con){
   statmentr}
   else{
    statement}
*/

let hour=21;
if(hour<=1 && hour>=6){
 console.log(`it will be an fantastic morning`)
}
else if(hour<=6 && hour>=12){
 console.log(`it is be you excited day to work `)
}
else if(hour<=12 && hour>=18){
 console.log(`work is done in express speed`)
}
else{
    console.log(`it is wonderful evening and your work will done`)
}

let mark=50;
if(mark>=90)
{
    console.log(`excellent`)
}
else if(mark>=80)
{
    console.log(`good`)
}
 else if(mark>=70)
{
    console.log(`average`)
}
else if(mark<=60 && mark>=40)
{
    console.log(`poor`)
}
else{
    console.log('better luck next time')
}

// switch

/*
switch(expression){
  case value:statement;
  break;
  case value:statement;
  break;
  case value:statement;
  break;
  default:statment;
  break;
}
*/

let traffiglight ="yellow";
switch(traffiglight)
{
    case "red":console.log("stop");
    break;
    case "green":console.log("go");
    break;
    case "yellow":console.log("wait");
    break;
    default:console.log('Pay fine');
    break;
}

// Fall through method
 let days='march';
 switch(days){
    case `monday`:
    case `tuesday`:
    case `wednesday`:
    case `thursday`:
    case `friday`:console.log("weeekday")
    break;
    case `saturday` &&  `sunday`:console.log(`weekend`)
    break;
    default:console.log('it will not an valid data')
}

// Nested If 
let userage1=19;
let height=170;
let weight=35;
if(age>=18)
{
   if(height>=170)
    {
      if(weight>=50 && weight<=85)
   {
    console.log('fitted')
   }
   else if(weight<=50){
        console.log(`your unfit`)
   }
   else{
    console.log('overweight')
   }

}
   else{
    console.log("not allowed for your height")
   } 
  }
else{
    console.log("not allowed for age")
}

// Ternary

/* 
condition ? "statement1 : statement2
*/

let pswd=true;
pswd? console.log('true'):console.log('false')
