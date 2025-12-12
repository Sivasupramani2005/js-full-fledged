// user can create their tasks
// user can delete a task
// user can able to search
// user can update a task and update a task


let tasks=[]
let resultelement=document.getElementById('result')

function rendering(array){
    resultelement.innerHTML=''
array.forEach((item,index)=>{
  resultelement.innerHTML += `<div>
                            <h1>${item}</h1>
                             <button onclick="deletetask(${index})">Delete</button>
                             </div>`
})


19

}

document.getElementById('addbtn').addEventListener("click",()=>{
let value=document.getElementById("input").value
tasks.push( value)
 rendering(tasks)
})


function deletetask(index){
    tasks.splice (index,1)
    rendering(tasks)
}

document.getElementById("searchkey").addEventListener("keyup" ,() =>{

let searchtask=document.getElementById('searchkey').value

 let filteredtask =tasks.filter(item =>{
    return item.includes(searchtask)

})

rendering(filteredtask)
})

