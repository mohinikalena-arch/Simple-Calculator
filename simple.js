function Add(){
    let a=Number(document.getElementById("num1").value);
    let b=Number(document.getElementById("num2").value);
    document.getElementById("result").innerHTML=a+b;
}
function Sub(){
    let a=Number(document.getElementById("num1").value);
    let b=Number(document.getElementById("num2").value);
    document.getElementById("result").innerHTML=a-b;
}
function Mul(){
    let a=Number(document.getElementById("num1").value);
    let b=Number(document.getElementById("num2").value);
    document.getElementById("result").innerHTML=a*b;
}
function Div(){
    let a=Number(document.getElementById("num1").value);
    let b=Number(document.getElementById("num2").value);
    document.getElementById("result").innerHTML=a/b;
    if (b==0){
        document.getElementById("result").innerHTML="Cannot divide by Zero";
    } else{
        document.getElementById("result").innerHTML=a/b;
    }
}