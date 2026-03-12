const form = document.getElementById("loginForm");
const rollInput = document.querySelector(".creds-rollno");
const passInput = document.querySelector(".creds-password");

form.addEventListener("submit", async function(e){

e.preventDefault();

const roll = rollInput.value.trim();
const password = passInput.value.trim();

try{

const response = await fetch("students.csv");
const csv = await response.text();

const rows = csv.split(/\r?\n/).slice(1);

let student = null;

rows.forEach(row => {

const cols = row.split(",");

const csvRoll = cols[1]?.trim();   // Roll No column
const csvPass = cols[2]?.trim();   // Password column

if(csvRoll === roll && csvPass === password){

student = {
roll: csvRoll,
name: cols[0],   // Name column

attendance:{
dm: cols[4],
ce: cols[5],
os: cols[6],
dbms: cols[7],
i40: cols[8],
hass: cols[9]
}

};

}

});

if(student){

localStorage.setItem("student", JSON.stringify(student));
window.location.href = "dashboard.html";

}
else{

alert("Invalid Roll Number or Password");

}

}
catch(err){

console.error("CSV Load Error:",err);

}

});