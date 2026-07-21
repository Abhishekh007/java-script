//Task 1 - Employee Profile

let name = "Naveen";
let employeeId = "EMP1001";
let department = "Frontend";
let salary = 25000;
let isPermanent = true;
console.log("Name :", name);//naveen
console.log("Employee ID :", employeeId);//EMP1001
console.log("Department :", department);//Frontend
console.log("Salary :", salary);//25000
console.log("Permanent :", isPermanent);//true

//Task 2 - Student Details

let student = {name: "Rahul",
    age: 21,
    course: "CSE",
    college: "KLE Engineering College",
    passed: true};
console.log("Student Name :", student.name);//Rahul
console.log("Course :", student.course);//CSE
console.log("Passed :", student.passed);//true


//Task 3 - Shopping Cart

let products = ["Milk", "Rice", "Oil", "Sugar", "Soap"];
console.log(products[0]);//milk
console.log(products[2]);//Oil
console.log(products[4]);//Sope
console.log(products.length);//5

//Task 4 - Company Employee Database

let employee = {
    name: "Naveen",
    designation: "Fullstack Developer",
    salary: 30000,
    skills: ["HTML", "CSS", "JavaScript"]
};
console.log("Employee Name :", employee.name);//Naveen
console.log("Designation :", employee.designation);//Fullstack Developer
console.log("Second Skill :", employee.skills[1]);//CSS

//Task 5 - Salary Calculation

let basicSalary = 25000;
let bonus = 5000;
let totalSalary = basicSalary + bonus;
console.log("Total Salary :", totalSalary);//30000

//Task 6 - GST Calculator

let productPrice = 4500;
let gst = 18;
let gstAmount = (productPrice * gst) / 100;
let finalAmount = productPrice + gstAmount;
console.log("GST Amount :", gstAmount);//810
console.log("Final Amount :", finalAmount);//5310

//Task 7 - Even or Odd

let number = 25;
console.log(number % 2 == 0 ? "Even Number" : "Odd Number");//odd number

//Task 8 - Login System

let username = "admin";
let password = 12345;
console.log(username == "admin" && password == 12345 ? "Login Success" : "Invalid Credentials");//LOgin Success

//Task 9 - Voting Eligibility

let age = 22;
console.log(age >= 18 ? "Eligible for Vote" : "Not Eligible");//Eligible for Vote

//Task 10 - EMI Eligibility

let salary1 = 40000;
let experience = 3;
console.log(salary > 30000 && experience >= 2 ? "Eligible" : "Not Eligible");//Not Eligible

//Task 11 - Product Discount

let price = 5000;
let discount = 10;
let discountAmount = (price * discount) / 100;
let finalPrice = price - discountAmount;
console.log("Discount Amount :", discountAmount);//500
console.log("Final Price :", finalPrice);//4500


//Task 12 - User Registration

let name1 = "Rahul";
let email = "rahul@gmail.com";
let phone = "9876543210";
let city = "Bangalore";
console.log("----- User Details -----");
console.log("Name :", name);//Naveen
console.log("Email :", email);//rahul@gmail.com
console.log("Phone :", phone);//9876543210
console.log("City :", city);//Bangalore

//Task 13 - Social Media Profile

let profile = {
    username: "rahul123",
    followers: 5000,
    following: 350,
    posts: 120,
    verified: true
};
console.log("Username :", profile.username);//rahul123
console.log("Followers :", profile.followers);//5000
console.log("Verified :", profile.verified);//true

//Task 14 - Restaurant Menu

let menu = ["Idli", "Dosa", "Poori", "Meals", "Parotta"];
console.log(menu[1]);//Dosa
console.log(menu[3]);//Meals
console.log(menu[4]);//Parotta

//Task 15 - Banking System

let balance = 25000;
let withdraw = 8000;
let remaining = balance - withdraw;
console.log("Remaining Balance :", remaining);//17000


//Task 16 - Mobile Store

let mobilePrice = 25000;
let exchange = 5000;
let coupon = 2000;
let finalAmount1 = mobilePrice - exchange - coupon;
console.log("Final Amount :", finalAmount);//5310

//Task 17 - Employee Promotion

let Eexperience = 5;
let performance = true;
console.log(Eexperience >= 5 && performance == true ? "Promotion Approved" : "Promotion Pending");//Promotion Approved

//Task 18 - Movie Ticket

let ticketPrice = 180;
let people = 5;
let totalAmount = ticketPrice * people;
console.log("Total Amount :", totalAmount);//900

//Task 19 - Weather App

let temperature = 38;

console.log(temperature >= 35 ? "Hot Day" : "Normal Weather");//Hot Day

//Task 20 - Mini HR Management (Real-Time)

let eemployee = {
    empCode: "EMP1001",
    name: "Rahul",
    department: "Frontend",
    designation: "Associate Software Engineer",
    salary: 28000,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    permanent: true
};
console.log("Employee Code :", eemployee.empCode);//EMP1001
console.log("Employee Name :", eemployee.name);//Rahul
console.log("Department :", eemployee.department);//Frontend
console.log("Salary :", eemployee.salary);//28000
console.log("Last Skill :", eemployee.skills[3]);//React
console.log("Permanent Status :", eemployee.permanent);//true