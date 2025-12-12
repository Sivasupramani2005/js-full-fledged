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