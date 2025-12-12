/*switch(expression){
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
 let days='monday';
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