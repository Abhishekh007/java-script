let employeeName = prompt("Enter Employee Name");
let loginTime = new Date();
console.log("Employee Name :", employeeName);//o/p:Employee Name : Ravi
console.log("Login Date :", loginTime.getDate());//o/p:Login Date : 15
console.log("Login Month :", loginTime.getMonth() + 1);//o/p:Login Month : 4
console.log("Login Year :", loginTime.getFullYear());//o/p:Login Year : 2023
console.log("Login Day :", loginTime.getDay());//o/p:Login Day : 3
console.log("Login Time :", loginTime.getHours() + ":" + loginTime.getMinutes() + ":" + loginTime.getSeconds());//o/p:Login Time : 9:30:45
let logoutTime = new Date();
logoutTime.setHours(18);
logoutTime.setMinutes(0);
logoutTime.setSeconds(0);
console.log("Logout Time :", logoutTime.getHours() + ":" + logoutTime.getMinutes() + ":" + logoutTime.getSeconds());//o/p:Logout Time : 18:0:0 
let workingHours = logoutTime.getHours() - loginTime.getHours();
console.log("Working Hours :", workingHours);//o/p:Working Hours : 9