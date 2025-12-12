// Looping statement 
// 1.for loop
// 2.while loop
// 3.Do-while loop
// 4.for-in loop
// 5.for-of loop

//  for Loop
/*
for(intialization,condtion,counter)
{
 
} */

for(let i=0;i<=10;i++){
    console.log(i)
}
for(let i=0;i<=10;i++)
    {
        if(i%2==0){
    console.log(i);
        }
}

// while loop
/*intilaisation;
while(condition)
    {
     statement; 
     Counter;
    }
*/
 
let a=10;
 while(a>=1)
    {
        console.log(a);
        a--;
    }

let num=1234;
  let sum=0;
  while(num>0){
    let last=num%10;/*1234 % 10==> 123*10 ==> 1230 ans(4)*/ 
    num=parseInt(num/10);
    sum=sum+last;
  }
  console.log(sum);

//   1234==> 4
//   1234/10 ==>123.4 parseint the value(123.4)==>123
//   sum=0+4;
//   sum=4+last(3)
// sum=7+last(2)
// sum=9+last(1).

// Do While-Loop
 
let num1=10;
 do{
    console.log(num1)
    num1++;
 }
 while(num1<=20)

