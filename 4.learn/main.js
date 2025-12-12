// filter is used filter all the elements in array by uasing the condition


// Syntax:
// Array.filter(function(para){
//     return Condition;
// // })

// let fruits=["apple","orange","grapes","banana"]

// let filteredfruits=fruits.filter( item=>{
// return item.includes("o");
// })

//  filteredfruits.forEach(item =>{
//      document.getElementById('result').innerHTML=`${item}`
//  })

document.getElementById("search").addEventListener("keyup",()=>{
     document.getElementById('result').innerHTML=""
    let searchkey=document.getElementById('search').value
    
    let filteredfruits=fruits.filter(item =>{
        return item.includes(searchkey)
    })
     filteredfruits.forEach(item =>{
     document.getElementById('result').innerHTML +=`<h1>${item}</h1>`
 })

})




