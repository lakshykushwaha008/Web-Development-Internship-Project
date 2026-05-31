function addNumbers(){

    let number1 =
    Number(document.getElementById("num1").value);

    let number2 =
    Number(document.getElementById("num2").value);

    let sum = number1 + number2;

    document.getElementById("result").innerHTML =
    "Result: " + sum;

}



function subtractNumbers(){

    let number1 =
    Number(document.getElementById("num1").value);

    let number2 =
    Number(document.getElementById("num2").value);

    let difference = number1 - number2;

    document.getElementById("result").innerHTML =
    "Result: " + difference;

}



function multiplyNumbers(){

    let number1 =
    Number(document.getElementById("num1").value);

    let number2 =
    Number(document.getElementById("num2").value);

    let product = number1 * number2;

    document.getElementById("result").innerHTML =
    "Result: " + product;

}



function divideNumbers(){

    let number1 =
    Number(document.getElementById("num1").value);

    let number2 =
    Number(document.getElementById("num2").value);

    let quotient = number1 / number2;

    document.getElementById("result").innerHTML =
    "Result: " + quotient;

}