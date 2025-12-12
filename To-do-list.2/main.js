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
                            <h1><input type="checkbox" onchange="togglecomplete(${item.id})"${item.iscompleted ? "checked": ""}>${item.name}-${item.iscompleted ? "completed":" "}</h1>
                             <button onclick="deletetask(${Date.now})">Delete</button>
                             </div>`
})




}

document.getElementById('addbtn').addEventListener("click",()=>{
let value=document.getElementById("input").value
let obj={id:Date.now(),name:value,iscompleted:false}
tasks.push( obj)
 rendering(tasks)
})


function deletetask(taskId){
tasks = tasks.splice (item => item.id != taskId)
    rendering(tasks)
}

document.getElementById("searchkey").addEventListener("keyup" ,() =>{

let searchtask=document.getElementById('searchkey').value

 let filteredtask =tasks.filter(item =>{
    return item.name.includes(searchtask)

})

rendering(filteredtask)
})

function togglecomplete(taskId){
    tasks = tasks.map((item)=>{
        if (item.id === taskId) {               
            item.iscompleted = !item.iscompleted
            return item
        } else {
            return item
        }

    })
    rendering(tasks)
}