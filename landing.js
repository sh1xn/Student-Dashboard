const student = JSON.parse(localStorage.getItem("student"));

if(!student){
window.location.href="login.html";
}

function setBar(id,value){

const bar = document.getElementById(id);
const text = document.getElementById(id+"Text");

if(bar){
bar.style.width = value + "%";
}

if(text){
text.innerText = value + "%";
}

}

setTimeout(()=>{

setBar("dm",student.attendance.dm);
setBar("ce",student.attendance.ce);
setBar("os",student.attendance.os);
setBar("dbms",student.attendance.dbms);
setBar("i40",student.attendance.i40);
setBar("hass",student.attendance.hass);

},200);