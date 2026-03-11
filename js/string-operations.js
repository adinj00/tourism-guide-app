function checkIsNumber(input_str) {
    let re = /\d$/;
    return re.test(input_str);
}

function checkIsPhoneNumber(input_str) {
    let re = /^(?:\+\d+|\d+)$/;
    return re.test()
}
function checkIsLetter(input_str) {
    // let re = /[a-zA-Z]$/;
    let re = /^[A-Za-zÀ-ÖØ-öø-ÿ-' ]+$/
    return re.test(input_str);
}

function formatPhoneInput(value) {
    let inputValue = value;
    if (inputValue.indexOf('+') !== 0)
        inputValue = inputValue.replace('+', '');
    return inputValue;
}

function formatCreditCard(value) {
    const formattedValue = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formattedValue;
}

function validateEmail(email) {
    let re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

function validatePhoneNumber(input_str) {
    var re = /^[0-9]{3}[0-9]{3}[0-9]{3,4}$/;
    return re.test(input_str);
}