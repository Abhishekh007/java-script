//Task 1 – Student Registration

let studentName = "Rahul";
let department = "CSE";
let cgpa = 8.6;
let status = cgpa >= 7 ? "Eligible" : "Not Eligible";
console.log("Student Name :", studentName);//o/p:Rahul
console.log("Department :", department);//o/p:CSE
console.log("CGPA :", cgpa);//o/p:8.6
console.log("Status :", status);//o/p:Eligible

//Task 2 – Online Shopping Bill

let productPrice = 2500;
let quantity = 3;
let total = productPrice * quantity;
let discount1 = 0;
let finalPrice;
if (total > 5000) {
    discount = total * 10 / 100;
}
finalPrice = total - discount;
console.log("Total :", total);//o/p:7500
console.log("Discount :", discount1);//o/p:750
console.log("Final Price :", finalPrice);//o/p:6750

//Task 3 – Employee Salary

let basicSalary = 35000;
let bonus = 5000;
let tax = 3000;
let netSalary = basicSalary + bonus - tax;
console.log("Basic Salary :", basicSalary);//o/p:35000
console.log("Bonus :", bonus);//o/p:5000
console.log("Tax :", tax);//o/p:3000
console.log("Net Salary :", netSalary);//o/p:37000

//Task 4 – Movie Ticket Booking

let movie = "Leo";
let ticketPrice = 180;
let tickets = 5;
let total1 = ticketPrice * tickets;
console.log("Movie :", movie);//o/p:Leo
console.log("Tickets :", tickets);//o/p:5
console.log("Total :", total1);//o/p:900

//Task 5 – Login System

let username = "admin";
let password = "12345";
if (username === "admin" && password === "12345") {
    console.log("Login Success");
} else {
    console.log("Invalid Username or Password");
}//o/p:Login Success

//Task 6 – Electricity Bill

let units = 250;
let bill;
if (units <= 100) {
    bill = units * 5;
}
else if (units <= 200) {
    bill = units * 7;
}
else {
    bill = units * 10;
}
console.log("Units :", units);//o/p:250
console.log("Bill Amount :", bill);//o/p:2500

//Task 7 – Restaurant Order

let menu = ["Dosa","Idly","Poori","Meals"];
console.log("First Item :", menu[0]);//o/p:Dosa
console.log("Last Item :", menu[menu.length-1]);//o/p:Meals
console.log("Total Items :", menu.length);//o/p:4
menu.push("Fried Rice");
menu.splice(1,1);
console.log(menu);//o/p:['Dosa', 'Poori', 'Meals', 'Fried Rice']

//Task 8 – Employee Object

let employee = {
    name:"Ravi",
    role:"Frontend Developer",
    salary:40000
};
console.log("Employee Name :", employee.name);//o/p:Ravi
console.log("Role :", employee.role);//o/p:Frontend Developer
console.log("Salary :", employee.salary);//o/p:40000

//Task 9 – Product Inventory

let products = [
    "Mouse",
    "Keyboard",
    "Monitor",
    "CPU",
    "Speaker"
];
for(let i=0;i<products.length;i++){
    console.log(i+1, products[i]);
}//o/p:1 'Mouse'
//  2 'Keyboard'
//  3 'Monitor'
//  4 'CPU'
//  5 'Speaker'

//Task 10 – Function

function calculateArea(length,width){
    let area = length * width;
    console.log("Area =", area);
}
calculateArea(20,10);//o/p:200

//Task 11 – Bank Deposit

let balance = 5000;
function deposit(amount){
    balance += amount;
}
function withdraw(amount){
    balance -= amount;
}
deposit(2000);
withdraw(1000);
console.log("Final Balance :", balance);//o/p:6000

//Task 12 – Callback Function

function addition(a,b){
    return a+b;
}
function calculate(callback,a,b){
    console.log(callback(a,b));//o/p:30
    console.log("Calculation Completed");//o/p:Calculation Completed
}
calculate(addition,10,20);

//Task 13 – Generator Function

function* coupon(){
    yield "WELCOME10";
    yield "SAVE20";
    yield "SUPER30";
    yield "BIG50";
    yield "MEGA100";
}
let code = coupon();
console.log(code.next().value);//o/p:WELCOME10
console.log(code.next().value);//o/p:SAVE20
console.log(code.next().value);//o/p:SUPER30
console.log(code.next().value);//o/p:BIG50
console.log(code.next().value);//o/p:MEGA100

//Task 14 – Currying

function discount2(a){
    return function(b){
        return function(c){
            console.log(a+b+c);//o/p:60
        }
    }
}
discount2(10)(20)(30);

//Task 15 – Spread Operator

let frontend = ["HTML","CSS","JS"];
let backend = ["Node","Express","MongoDB"];
let fullStack = [...frontend,...backend];
console.log(fullStack);//o/p:['HTML', 'CSS', 'JS', 'Node', 'Express', 'MongoDB']

//Task 16 – Rest Operator

function sum(...numbers){
    let total = 0;
    for(let num of numbers){
        total += num;
    }
    console.log(total);//o/p:150
}
sum(10,20,30,40,50);

//Task 17 – Array Destructuring

let colors = ["Red","Blue","Green","Yellow"];
let [c1,c2,c3,c4] = colors;
console.log(c1);//o/p:Red
console.log(c2);//o/p:Blue
console.log(c3);//o/p:Green
console.log(c4);//o/p:Yellow

//Task 18 – Object Destructuring

let user = {
    name:"Navi",
    city:"Salem",
    role:"Developer"
};
let {name,city,role} = user;
console.log(name);//o/p:Navi
console.log(city);//o/p:Salem
console.log(role);//o/p:Developer

//Task 19 – Shopping Cart

let cart = ["Mobile","Laptop","Watch"];
console.log(cart);//o/p: ['Mobile', 'Laptop', 'Watch']
cart.push("Headphone");
console.log(cart);//o/p:['Mobile', 'Laptop', 'Watch', 'Headphone']
cart.pop();
console.log(cart);//o/p: ['Mobile', 'Laptop', 'Watch']
cart.shift();
console.log(cart);//o/p:['Laptop', 'Watch']
cart.unshift("Tablet");
console.log(cart);//o/p:['Tablet', 'Laptop', 'Watch']

//Task 20 – Product Search

let products1 = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Speaker"
];
if(products1.includes("Monitor")){
    console.log("Product Available");
}
else{
    console.log("Out of Stock");
}//o/p:Product Available