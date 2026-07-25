//Task 1: Student Registration Form

let studentName = "Rahul";
let age = 21;
let department = "Computer Science";
let cgpa = 8.7;
console.log("Student Name :", studentName);//o/p: Student Name : Rahul
console.log("Age :", age);//o/p: Age : 21
console.log("Department :", department);//o/p: Department : Computer Science
console.log("CGPA :", cgpa);//o/p: CGPA : 8.7


//Task 2: Employee Details

let employee = {
    empId: "EMP1001",
    empName: "Naveen",
    department: "Frontend",
    salary: 30000
};
console.log("Employee Name :", employee.empName);//o/p: Employee Name : Naveen
console.log("Salary :", employee.salary);//o/p: Salary : 30000


//Task 3: Shopping Cart

let products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headset"];
console.log("First Product :", products[0]);//o/p: First Product : Laptop
console.log("Last Product :", products[products.length - 1]);//o/p: Last Product : Headset
console.log("Total no of Products :", products.length);//o/p: Total no of Products : 5

//Task 4: Student Marks

let sub1 = 80;
let sub2 = 85;
let sub3 = 90;
let sub4 = 88;
let sub5 = 92;
let total = sub1 + sub2 + sub3 + sub4 + sub5;
let average = total / 5;
console.log("Total :", total);//o/p:Total:435
console.log("Average :", average);//o/p:Average:87

//Task 5: Age Checker

let age1 = 20;
if (age1 >= 18) {
    console.log("Eligible to Vote");
} else {
    console.log("Not Eligible");
}//o/p:Eligible to Vote

//Task 6: Login System

let username = "admin";
let password = "12345";
if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}//o/p:Login Successful


//Task 7: Calculator

let num1 = 20;
let num2 = 10;
console.log("Addition :", num1 + num2);//o/p:Addition : 30
console.log("Subtraction :", num1 - num2);//o/p:Subtraction : 10
console.log("Multiplication :", num1 * num2);//o/p:Multiplication : 200
console.log("Division :", num1 / num2);//o/p:Division : 2
console.log("Modulus :", num1 % num2);//o/p:Modulus : 0

//Task 8: Electricity Bill

let customerName = "Rahul";
let units = 150;
let bill;
if (units <= 100) {
    bill = units * 2;
} else if (units <= 200) {
    bill = units * 4;
} else {
    bill = units * 6;
}
console.log("Customer Name :", customerName);//o/p:Customer Name :Rahul
console.log("Units :", units);//0/p:150
console.log("Bill Amount :", bill);//o/p:600

//Task 9: Employee Salary

let basicSalary = 25000;
let bonus = 5000;
let grossSalary = basicSalary + bonus;
console.log("Gross Salary :", grossSalary);//o/p:30000

//Task 10: Movie Ticket Price

let ticketPrice = 180;
let tickets = 5;
let totalAmount = ticketPrice * tickets;
console.log("Ticket Price :", ticketPrice);//o/p:108
console.log("Number of Tickets :", tickets);//o/p:5
console.log("Total Amount :", totalAmount);//o/p:900

//Task 11: Product Discount
let productName = "Laptop";
let price = 6000;
let discount;
let finalPrice;
if (price > 5000) {
    discount = price * 20 / 100;
} else {
    discount = price * 10 / 100;
}
finalPrice = price - discount;
console.log("Product :", productName);//o/p:laptop
console.log("Original Price :", price);//o/p:6000
console.log("Discount :", discount);//o/p:1200
console.log("Final Price :", finalPrice);//o/p:4800

//Task 12: Function Practice

function studentDetails(name, department, cgpa) {
    console.log("Name :", name);//o/p:Rahul
    console.log("Department :", department);//o/p:Computer Science
    console.log("CGPA :", cgpa);//o/p:8.7
}
studentDetails("Rahul", "Computer Science", 8.7);

//Task 13: Bank Balance

let accountHolder = "Rahul";
let currentBalance = 50000;
let withdrawAmount = 10000;
let remainingBalance = currentBalance - withdrawAmount;
console.log("Account Holder :", accountHolder);//o/p:Rahul
console.log("Current Balance :", currentBalance);//o/p:50000
console.log("Withdraw Amount :", withdrawAmount);//o/p:10000
console.log("Remaining Balance :", remainingBalance);//o/p:40000


//Task 14: Mobile Recharge

let mobileNumber = "9876543210";
let rechargeAmount = 399;
console.log("Recharge Successful");//o/p:Recharge Successful
console.log("Mobile Number :", mobileNumber);//o/p:9876543210
console.log("Recharge Amount :", rechargeAmount);//o/p:399

//Task 15: Restaurant Bill

let foodName = "Biryani";
let quantity = 2;
let price1 = 250;
let totalBill = quantity * price;
console.log("Food Name :", foodName);//o/p:Biryani
console.log("Quantity :", quantity);//o/p:2
console.log("Price :", price1);//o/p:205
console.log("Total Bill :", totalBill);//o/p:500

//Mini Project

//Employee Management System

// Employee Management System

let employe = {
    empId1: "EMP101",
    name1: "Rahul",
    department1: "Frontend",
    salary1: 30000,
    experience1: 3,
    skills1: ["HTML", "CSS", "JavaScript"]
};
let choice = Number(prompt(`
1. Add Employee Details
2. Display Employee Details
3. Calculate Salary
4. Check Employee Experience
5. Show Employee Skills
6. Exit
Enter Your Choice:
`));
switch (choice) {
    case 1:
        employee.empId1 = prompt("Enter Employee ID");
        employee.name1 = prompt("Enter Employee Name");
        employee.department1 = prompt("Enter Department");
        employee.salary1 = Number(prompt("Enter Salary"));
        employee.experience1 = Number(prompt("Enter Experience"));
        console.log("Employee Added Successfully");
        break;
    case 2:
        for (let key in employe) {
            if (key != "skills") {
                console.log(`${key} : ${employe[key]}`);
            }
        }
        break;
    case 3:
        let bonus = employe.salary1 * 10 / 100;
        let totalSalary = employe.salary1 + bonus;
        console.log("Basic Salary :", employe.salary1);
        console.log("Bonus :", bonus);
        console.log("Total Salary :", totalSalary);
        break;
    case 4:
        if (employe.experience1 >= 2) {
            console.log("Experienced Employee");
        } else {
            console.log("Fresher Employee");
        }
        break;
    case 5:
        console.log("Employee Skills");
        for (let skill of employe.skills1) {
            console.log(skill);
        }
        break;
    case 6:
        console.log("Thank You");
        break;
    default:
        console.log("Invalid Choice");
}

//i/p:2
//o/p:empId : EMP101
//o/p:name : Rahul
//o/p:department : Frontend
//o/p:salary : 30000
//o/p:experience : 3
//i/p:3
//o/p:Basic Salary : 30000
//o/p:Bonus : 3000
//o/p:Total Salary : 33000
//i/p:4
//o/p:Experienced Employee
//i/p:5
//o/p:Employee Skills
//o/p:HTML
//o/p:CSS
//o/p:JavaScript
//i/p:6
//o/p:Thank You
//i/p:1
//o/p:Enter Employee ID
//i/p:EN001
//o/p:Enter Employee Name
//i/p:Rahul
//o/p:Enter Department
//i/p:CSE
//o/p:Enter Salary
//i/p:20000
//o/p:Enter Experience
//i/p:2
//o/p:Employee Added Successfully
