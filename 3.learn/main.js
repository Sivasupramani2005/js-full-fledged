// for each is used to display the element in one-by-one citeria 

let vegetable=["carrot","betroot","cucumber","ladies finger"]
// vegetable.forEach(function(currentvalues){
//     debugger
//     document.getElementById('result').innerHTML+=`<h1>${currentvalues}</h1>`
// })

vegetable.forEach((currentvalues) => {
    document.getElementById('result').innerHTML += `<h1>${currentvalues}</h1>`
});
// // shift
// document.getElementById('result').innerHTML =vegetable.shift()
// document.getElementById('result').innerHTML=vegetable

// // unshift
// document.getElementById('result').innerHTML =vegetable.unshift()
// document.getElementById('result').innerHTML=vegetable

// // concat or merging

// let fruits=["banana","apple","orange","lemon"]
// 1