// map method is used to alter a array and store the alter values in the new array.

let numbers=["4","3","2","1"]


 let numbers1=numbers.map(item =>{
  return item*2
   })
   document.getElementById("result").innerHTML=numbers1
