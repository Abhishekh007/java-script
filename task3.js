//Task 1: Employee Login System

let username = prompt("Enter Username");
let password = prompt("Enter Password");
if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}//if (username === "admin" && password === "12345") then login successful else invalid username or password

//Task 2: E-Commerce Discount

let amount = 6500;
let discount = 0;
if (amount >= 5000) {
    discount = amount * 20 / 100;
    console.log("20% Discount Applied");
} else {
    console.log("No Discount");
}
let finalAmount = amount - discount;
console.log("Discount :", discount);
console.log("Final Amount :", finalAmount);

//o/p: 20% Discount Applied
//     Discount : 1300
//     Final Amount : 5200

//Task 3: ATM Withdrawal

let balance = 10000;
let withdraw = 4000;
if (withdraw <= balance) {
    balance = balance - withdraw;
    console.log("Transaction Success");
    console.log("Balance :", balance);
} else {
    console.log("Insufficient Balance");
}

//o/p: Transaction Success
//     Balance : 6000


//Task 4: Student Grade System

let mark = 87;
if (mark >= 90) {
    console.log("Grade A");
}
else if (mark >= 80) {
    console.log("Grade B");
}
else if (mark >= 70) {
    console.log("Grade C");
}
else {
    console.log("Fail");
}

//o/p: Grade B

//Task 5: Traffic Signal
let signal = "green";
switch (signal) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid");
}
//o/p: Go

//Task 6: Online Shopping Delivery Charge

let order = 750;
let delivery = 0;
if (order >= 1000) {
    delivery = 0;
} else {
    delivery = 80;
}
let total = order + delivery;
console.log("Order Amount :", order);
console.log("Delivery :", delivery);
console.log("Total :", total);

//o/p: Order Amount : 750
//     Delivery : 80
//     Total : 830

//Task 7: User Age Verification

let age = Number(prompt("Enter Your Age"));
if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}

//o/p:16= Not Eligible
//o/p:18= Eligible

//Task 8: Find Largest Number

let a = 10;
let b = 20;
let c = 15;
if (a > b && a > c) {
    console.log(a);
}
else if (b > c) {
    console.log(b);
}
else {
    console.log(c);
}
//o/p: 20

//Task 9: Mobile Password

let pin = prompt("Enter 4 Digit PIN");
if (pin.length === 4) {
    console.log("Login Success");
} else {
    console.log("Invalid PIN");
}

//o/p: 1234= Login Success
//o/p: 123= Invalid PIN
//o/p: 12345= Invalid PIN

//Task 10: Product Stock

let stock = 0;
if (stock === 0) {
    console.log("Out of Stock");
} else {
    console.log("Available");
}
//o/p: Out of Stock

//Task 11: Employee Salary Bonus

let salary = 45000;
let bonus;
if (salary > 50000) {
    bonus = 10000;
}
else if (salary > 30000) {
    bonus = 5000;
}
else {
    bonus = 2000;
}
console.log("Bonus :", bonus);//o/p: Bonus : 5000

//Task 12: Electricity Bill

let units = 150;
let bill;
if (units <= 100) {
    bill = units * 2;
}
else if (units <= 200) {
    bill = units * 4;
}
else {
    bill = units * 6;
}
console.log("Bill :", bill);//o/p: Bill : 600

//Task 13: Movie Ticket Booking

let age = 20;
if (age < 5) {
    console.log("Free");
}
else if (age <= 18) {
    console.log("Ticket Price : ₹100");
}
else {
    console.log("Ticket Price : ₹200");
}
//o/p: Ticket Price : ₹200

//Task 14: Hospital Token System

let patient = "Emergency";
switch (patient) {

    case "Emergency":
        console.log("Token 1");
        break;
    case "Senior Citizen":
        console.log("Priority");
        break;
    case "Normal":
        console.log("Regular Queue");
        break;
    default:
        console.log("Invalid");

}//o/p: Token 1

//Task 15: Company Attendance
let attendance = "Present";
switch (attendance) {
    case "Present":
        console.log("Working");
        break;
    case "Leave":
        console.log("Leave Approved");
        break;
    case "Absent":
        console.log("Salary Deduction");
        break;
    default:
        console.log("Invalid");
}//o/p: Working

//Task 16: Grocery Cart Total

let rice = 500;
let sugar = 300;
let oil = 250;
let total = rice + sugar + oil;
if (total > 1000) {
    total = total - (total * 10 / 100);
}
console.log("Total :", total);//o/p: Total : 900

//Task 17: Array Task

let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
for (let i = 0; i < products.length; i++) {
    console.log(i + 1, products[i]);
}
//o/p: 1 Laptop
//     2 Mouse
//     3 Keyboard
//     4 Monitor

//Task 18: Employee Database
let employee = {
    name: "Rahul",
    role: "Developer",
    salary: 50000
};
for (let key in employee) {
    console.log(employee[key]);
}//o/p: Rahul
//     Developer
//     50000

//Task 19: Type Casting

let num = Number("100");
let bool = Boolean("true");
let str = String(200);
console.log(num);//o/p: 100
console.log(bool);//o/p: true
console.log(str);//o/p: 200

//Task 20: Banking Menu
let choice = 2;
switch (choice) {
    case 1:
        console.log("Deposit");
        break;
    case 2:
        console.log("Withdraw");
        break;
    case 3:
        console.log("Balance");
        break;
    case 4:
        console.log("Exit");
        break;
    default:
        console.log("Invalid Choice");


    }
    //o/p: Withdraw

// Mini Project :Employee Management System

let employees = [
    {
        empCode: "EMP1001",
        name: "Rahul",
        department: "Frontend",
        salary: 30000,
        attendance: "Present"
    },
    {
        empCode: "EMP1002",
        name: "Naveen",
        department: "Backend",
        salary: 35000,
        attendance: "Leave"
    }
];

let choice = Number(prompt(`
1. Add Employee
2. Show Employee Details
3. Calculate Bonus
4. Check Attendance
5. Print Salary
6. Exit

Enter Your Choice:
`));
switch (choice) {
    case 1:
        let emp = {
            empCode: prompt("Enter Employee Code"),
            name: prompt("Enter Employee Name"),
            department: prompt("Enter Department"),
            salary: Number(prompt("Enter Salary")),
            attendance: prompt("Enter Attendance")
        };
        employees.push(emp);
        console.log("Employee Added Successfully");
        break;
    case 2:      
        for (let employee of employees) {
            for (let key in employee) {
                console.log(`${key} : ${employee[key]}`);
            }
        }
        break;
    case 3:
        for (let employee of employees) {
            let bonus;
            if (employee.salary >= 30000) {
                bonus = employee.salary * 10 / 100;
            } else {
                bonus = employee.salary * 5 / 100;
            }
            console.log(`${employee.name} Bonus : ₹${bonus}`);
        }
        break;
    case 4:
        for (let employee of employees) {
            if (employee.attendance === "Present") {
                console.log(`${employee.name} - Present`);
            } else {
                console.log(`${employee.name} - ${employee.attendance}`);
            }
        }
        break;
    case 5:
        for (let i = 0; i < employees.length; i++) {
            console.log(`${employees[i].name} : ₹${employees[i].salary}`);
        }
        break;
    case 6:
        console.log("Thank You");
        break;
    default:
        console.log("Invalid Choice");
}

//o/p: 1. Add Employee
//     2. Show Employee Details
//     3. Calculate Bonus
//     4. Check Attendance
//     5. Print Salary
//     6. Exit

//o/p: Enter Your Choice:
//o/p: 1
//o/p:enter all employee details
//o/p: 2
//o/p: empCode : EMP1001
//o/p: name : Rahul
//o/p: department : Frontend
//o/p: salary : 30000
//o/p: attendance : Present
//o/p: empCode : EMP1002
//o/p: name : Naveen
//o/p: department : Backend
//o/p: salary : 35000
//o/p: attendance : Leave
//o/p:3
//o/p: Rahul Bonus : ₹3000
//o/p: Naveen Bonus : ₹3500
//o/p:4
//o/p: Rahul - Present
//o/p: Naveen - Leave
//o/p:5
//o/p: Rahul : ₹30000
//o/p: Naveen : ₹35000
//o/p:6
//o/p: Thank You
//o/p:7
//o/p: Invalid Choice




