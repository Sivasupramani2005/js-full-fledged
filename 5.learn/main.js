//   find is used to select the array by using conditions.
  
  let emails=["hello@gmail.com","world@gmail.com","shiva@gmail.com","abi@gmail.com"]

document.getElementById("checkbtn").addEventListener("click",()=>{
 let currentvalue=document.getElementById("input").value
let findemail=emails.find(item =>{
     return currentvalue === item
})
if(currentvalue === undefined){
    document.getElementById("result").innerHTML="the email is not found"
}
else{
    document.getElementById("result").innerHTML= findemail
}
})