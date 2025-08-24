
document.getElementById('btn-login')
    .addEventListener('click', function(){

        const mobileNumber = '01772147448';
        const pinNumber = 1234;

        const mobileNumberBox =  document.getElementById('mobile-number').value;
        const pinNumberBox =  document.getElementById('pin-number').value;

        if(mobileNumberBox == mobileNumber && pinNumberBox == pinNumber){
             window.location.href = 'home.html';

        document.getElementById('mobile-number').value = '';
        document.getElementById('pin-number').value = '';

        }
        else{
            alert('Invalid Information, Please Try Again');
        }

        
    });