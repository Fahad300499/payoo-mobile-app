
const accountNumberIs = 12345678910;
const transactionData = [];

// get value with parseInt function (make reusable)
function getValueWithParseInt(id){
    const getId= document.getElementById(id);
    const getValue = getId.value;
    const getParseInt = parseInt(getValue);
    return getParseInt;
}

// get innerText with parseInt function (make reusable)
function getInnerTextWithParseInt(id){
    const getId= document.getElementById(id);
    const getInnerText = getId.innerText;
    const getParseIntOfInnerText = parseInt(getInnerText);
    return getParseIntOfInnerText;
}

// get value - function (make reusable)
function getValue(id){
    const getIdElement= document.getElementById(id);
    const getValueElement = getIdElement.value;
    return getValueElement;
}

// function to toggol
function handleToggol(id){
const forms = document.getElementsByClassName('form');
                for(const form of forms){
                    form.style.display = 'none';
                }
                  document.getElementById(id).style.display ='block';
}

// function to toggol on button active 
function handleToggolBtn(id){
const formButtons = document.getElementsByClassName('form-btn');
                for(const formBtn of formButtons){
                    formBtn.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]');

                    formBtn.classList.add('border-gray-400');
                }
            document.getElementById(id).classList.remove('border-gray-400');

                  document.getElementById(id).classList.add('border-[#0874f2]', 'bg-[#0874f20d]');
}



// add money button event handler

document.getElementById('btn-add-money')
    .addEventListener('click', function(){

        const addAmount = getValueWithParseInt('add-amount-box');
        const bank = getValue('bank-name');
        const accountNumber = getValueWithParseInt('bank-account-number');
        const pinNumber = getValue('pin-number');
        const avaiableBalanceAmount = getInnerTextWithParseInt('avaiable-update-balance');
      
        if(accountNumber === accountNumberIs && pinNumber === '1234'){
            const totalneW = addAmount + avaiableBalanceAmount;
            document.getElementById('avaiable-update-balance').innerText = totalneW;
    }
        else{
            alert('Invalid Information');
    }     

    const data = {
        name: 'Add Money',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data);
    
    })


 // cashout button event handler

document.getElementById('withdraw-button')
    .addEventListener('click', function(){
        const cashOutAmount = getValueWithParseInt('cashout-amount');
        const avaiableBalanceAmount = getInnerTextWithParseInt('avaiable-update-balance');
        const totalneWbalance = avaiableBalanceAmount - cashOutAmount;
        document.getElementById('avaiable-update-balance').innerText = totalneWbalance;


        const data = {
        name: 'Cash Out',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data);
    
    })

// Transfer Money button event handler
document.getElementById('transfer-money-button')
    .addEventListener('click', function(){
        const TransferAmount = getValueWithParseInt('transfer-amount');
        const avaiableBalanceAmount = getInnerTextWithParseInt('avaiable-update-balance');
        const totalneWbalance = avaiableBalanceAmount - TransferAmount;
        document.getElementById('avaiable-update-balance').innerText = totalneWbalance;

        const data = {
        name: 'Transfer Money',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data);
    })

    // Get Bonus button event handler
document.getElementById('get-bonus-btn')
    .addEventListener('click', function(){
        
    })


    // pay bill button event handler
document.getElementById('pay-now-button')
    .addEventListener('click', function(){
        const billAmount = getValueWithParseInt('bill-amount');
        const avaiableBalanceAmount = getInnerTextWithParseInt('avaiable-update-balance');
        const totalneWbalance = avaiableBalanceAmount - billAmount;
        document.getElementById('avaiable-update-balance').innerText = totalneWbalance;

        const data = {
        name: 'Pay Bill',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data);
    })

     // transaction history event handler
document.getElementById('transaction-btn')
    .addEventListener('click', function(){
         const transactionBody = document.getElementById('transaction-container');
         transactionBody.innerText = '';

        for(const data  of transactionData){
            const div = document.createElement('div');
            div.innerHTML =`
                <div class="bg-white mt-3 flex ml-2 p-3 rounded-md ">
            
                <div class="p-3 bg-[#f4f5f7] rounded-full mr-3">
                    <img src="assets/wallet1.png" alt="" srcset="">
                </div>
                <div>
                    <h2 class="font-medium text-lg">${data.name}</h2>
                    <p>${data.date}</p>
                </div>
                </div>
            `
             transactionBody.appendChild(div);
        }       
    })


    // log out work 

    document.getElementById('logout-button')
        .addEventListener('click', function(){

          window.history.back();

        });



 
// event on add money button toggol
        document.getElementById('add-money-btn')
            .addEventListener('click', function(){

                  handleToggol('add-money');
                  handleToggolBtn('add-money-btn');
            });

// event on add cash Out button toggol
        document.getElementById('cash-out-btn')
            .addEventListener('click', function(){

                  handleToggol('cash-out'); 
                  handleToggolBtn('cash-out-btn');   
            });

// event on add transfer money button toggol
        document.getElementById('transfer-money-btn')
            .addEventListener('click', function(){

                  handleToggol('transfer-money');
                  handleToggolBtn('transfer-money-btn');   

            });

// event on add get bonus button toggol
        document.getElementById('get-bonus-btn')
            .addEventListener('click', function(){

                  handleToggol('get-bonus');
                  handleToggolBtn('get-bonus-btn');   
            });       


// event on add pay bill button toggol
        document.getElementById('pay-bill-btn')
            .addEventListener('click', function(){

                  handleToggol('pay-bill');
                  handleToggolBtn('pay-bill-btn');   

            });            

// event on add transaction button toggol
        document.getElementById('transaction-btn')
            .addEventListener('click', function(){

                  handleToggol('transaction-parent');
                  handleToggolBtn('transaction-btn');   

            }); 

            
