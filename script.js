document.getElementById("login-btn").addEventListener('click', function(){
    const numberInput = document.getElementById('input-number');
    const ContactNumber = numberInput.value;
    console.log(ContactNumber);

    const pinNumber = document.getElementById('input-pin');
    const rightPin = pinNumber.value;
    console.log(rightPin);

    if( ContactNumber == "123456789" && rightPin == "1234"){
        alert("Nice Login Sucsses")

        window.location.replace("./home.html")
    }
else{
    alert("wrong password")
    return;

}
})