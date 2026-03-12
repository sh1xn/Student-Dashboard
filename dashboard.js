const student = JSON.parse(localStorage.getItem("student"));

if(!student){
window.location.href="login.html";
}

const welcome = document.getElementById("welcomeText");

if(welcome){
welcome.innerText = "Welcome, " + student.name;
}