const button= document.getElementById("join")
button.addEventListener("click",function(){
  let firstname=  document.getElementById("firstname").value
  let lastname= document.getElementById("lastname").value
  if(firstname ==='' || lastname ===''){
    alert("Please insert any value")
  }
  else{
    document.getElementById("result").innerHTML=`${firstname}  ${lastname}`
  }
   })