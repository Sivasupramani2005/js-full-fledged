
function validateIsNumber(order) {
    return new Promise((resolve, reject) => {
        const orderNum = Number(order);
        if (!isNaN(orderNum)) {
            resolve(orderNum);
        } else {
            reject('Please enter a valid number');
        }
    });
}


function validateInRange(orderNum) {
    return new Promise((resolve, reject) => {
        if (orderNum >= 100 && orderNum <= 1000) {
            resolve('Your order is registered');
        } else {
            reject('Order must be between 100 and 1000');
        }
    });
}


function checkorder() {
    let order = document.querySelector("#food").value;
    
    if (order.trim() === '') {
        return Promise.reject('Please enter the registration number');
    }
    

    return validateIsNumber(order)
        .then(validateInRange)
        .catch(error => {
            throw error; 
        });
}

document.getElementById("checkorder").addEventListener('click', async () => {
    try {
        const result = await checkorder();
        document.getElementById("result").innerHTML = `<h1>${result}</h1>`;
    }
    catch(error) {
        document.getElementById("result").innerHTML = `<h1>${error}</h1>`;
    }
});

document.getElementById("food").addEventListener('mouseover', () => {
    if (document.getElementById('result').innerHTML !== '') {
        document.getElementById('result').innerHTML = "";
    }
});
