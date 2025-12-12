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