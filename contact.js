// const hamburger = document.querySelector(".ham");
// const navlink = document.querySelector("#navlink");
// const navlist = document.querySelectorAll(".navlist");

// hamburger.addEventListener("click", ()=>{
//     hamburger.classList.toggle("active");
//     navlink.classList.toggle("active");
//     // navlist.classList.toggle("active");
// })
// navlist.forEach(n => n.addEventListener("click", ()=>{
//     hamburger.classList.remove("active");
//     navlink.classList.remove("active");
// }))
function validate(){
// let submit = document.getElementsByClassName('BtnSub');
let fname = document.getElementById('fname').value;
let email = document.getElementById('email').value;
let phnumber = document.getElementById('phnumber').value;
let error1 = document.getElementById('error1');
let error2 = document.getElementById('error2');
let error3 = document.getElementById('error3');
let error4 = document.getElementById('error4');

error1.innerHTML = " "
    document.getElementById('error1').style.color = "red"

error2.innerHTML = " "
    document.getElementById('error2').style.color = "red"

error3.innerHTML = " "
    document.getElementById('error3').style.color = "red"

error4.innerHTML = " "
    document.getElementById('error4').style.color = "red"

if (fname.length <= 0){
    error1.innerHTML = "!!! fill in required name"
    return false
}
if (!email.includes("@" && ".com")){
    error2.innerHTML = "!!! Email address is missing the '@' symbol."
    error3.innerHTML = "!!! Looks like the email address is missing a domainn (e.g '.com')"
    return false 
}
 if (phnumber.length <= 10){
    error4.innerHTML = "!!! Number must be eleven characters"
    return false;
}
alert("Thanks for your feedback, we'll get back to you shortly")
return true;
}