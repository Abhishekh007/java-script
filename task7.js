    //1. Student Registration (Variables + Objects)
    let student = {
        name: "Rahul",
        age: 21,
        department: "CSE",
        courseFee: 50000
    };
    console.log("Student Name :", student.name);//o/p:Student Name : Rahul
    console.log("Age :", student.age);//o/p:Age : 21
    console.log("Department :", student.department);//o/p:Department : CSE
    console.log("Course Fee :", student.courseFee);//o/p:Course Fee : 50000
    if (student.age >= 18) {
        console.log("Status : Eligible");
    } else {
        console.log("Status : Not Eligible");
    }//o/p:Status : Eligible

    //2. Employee Salary Calculator (Functions)
    let basicSalary = 35000;
    let bonus = 5000;
    let deduction = 3000;
    function calculateSalary(basic, bonus, deduction) {
        let totalSalary = basic + bonus - deduction;
        console.log("Basic Salary :", basic);//o/p:Basic Salary : 35000
        console.log("Bonus :", bonus);//o/p:Bonus : 5000
        console.log("Deduction :", deduction);//o/p:Deduction : 3000
        console.log("Total Salary :", totalSalary);//o/p:Total Salary : 37000
    }
    calculateSalary(basicSalary, bonus, deduction);

    //3. Shopping Cart (Array)

    let cart = ["Laptop", "Mouse", "Keyboard", "Headphone"];
    cart.push("Mobile");
    console.log("After Adding Product :", cart);//o/p:After Adding Product : [ 'Laptop', 'Mouse', 'Keyboard', 'Headphone', 'Mobile' ]
    cart.pop();
    console.log("After Removing Last Product :", cart);//o/p:After Removing Last Product : [ 'Laptop', 'Mouse', 'Keyboard', 'Headphone' ]
    console.log("Total Products :", cart.length);//o/p:Total Products : 4
    console.log("First Product :", cart[0]);//o/p:First Product : Laptop
    console.log("Last Product :", cart[cart.length - 1]);//o/p:Last Product : Headphone

    //4. Login Validation (If Else)

    let username = "admin";
    let password = "12345";
    let enteredUsername = "admin";
    let enteredPassword = "12345";
    if (enteredUsername === username && enteredPassword === password) {
        console.log("Login Success");
    } else {
        console.log("Invalid Username or Password");
    }//o/p:Login Success

    //5. Movie Ticket Booking (Ternary)

    let age = 20;
    let result = age >= 18 ? "Eligible" : "Not Eligible";
    console.log("Age :", age);//o/p:Age : 20
    console.log("Status :", result);//o/p:Status : Eligible

    //6. Employee Search (Array + Find)

    let employees = [
        { name: "Arun", salary: 25000 },
        { name: "Kavin", salary: 40000 },
        { name: "Ravi", salary: 55000 }
    ];
    let searchName = "Kavin";
    let employee = employees.find((currentEmployee) => {
        return currentEmployee.name === searchName;
    });
    console.log(employee);
    //o/p:{ name: 'Kavin', salary: 40000 }

    //7. Product Filter (Filter)
    let products = [
        { name: "Mouse", price: 400 },
        { name: "Keyboard", price: 700 },
        { name: "Pen Drive", price: 300 },
        { name: "Headphone", price: 900 },
        { name: "USB Cable", price: 250 }
    ];
    let filteredProducts = products.filter((product) => {
        return product.price < 500;
    });
    console.log(filteredProducts);
    //o/p:[ { name: 'Mouse', price: 400 }, { name: 'Pen Drive', price: 300 }, { name: 'USB Cable', price: 250 } ]

    //8. Student Marks (Map)

    let marks = [45, 56, 67, 89];
    let newMarks = marks.map((mark) => {
        return mark + 5;
    });
    console.log("Original Marks :", marks);//o/p:Original Marks : [ 45, 56, 67, 89 ]
    console.log("New Marks :", newMarks);//o/p:New Marks : [ 50, 61, 72, 94 ]

    //9. Attendance Checker (Every)

    let marks = [90, 85, 70, 65];
    let result = marks.every((mark) => {
        return mark > 50;
    });
    console.log("Every Student Scored Above 50 :", result);
    //o/p:Every Student Scored Above 50 : true


    //10. OTP Generator (Math + String)

    let otp = Math.floor(100000 + Math.random() * 900000);
    console.log("Generated OTP :", otp);
    //o/p:Generated OTP : 123456 (example output, will vary each time)


    //11. Password Strength Checker (String)

    let password = "Abc@1234";
    let hasNumber = [...password].some((c) => c >= "0" && c <= "9");
    let hasUppercase = [...password].some((c) => c >= "A" && c <= "Z");
    let hasSpecial = [...password].some((c) => "!@#$%^&*".includes(c));
    if (
        password.length >= 8 &&
        hasNumber &&
        hasUppercase &&
        hasSpecial
    ) {
        console.log("Strong Password");
    } else {
        console.log("Weak Password");
    }//o/p:Strong Password

    //12. Product Search (Includes)

    let products = ["Laptop", "Mobile", "Watch", "Camera"];
    let searchProduct = "Mobile";
    if (products.includes(searchProduct)) {
        console.log("Available");
    } else {
        console.log("Not Available");
    }
    //o/p:Available

    //13. Current Digital Clock (Date + setInterval)

    function digitalClock() {
        let date = new Date();
        let hours = date.getHours();
        let minutes = date.getMinutes();
        let seconds = date.getSeconds();
        let ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        hours = hours === 0 ? 12 : hours;
        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;
        console.log(hours + ":" + minutes + ":" + seconds + " " + ampm);
    }
    setInterval(digitalClock, 1000);
    //o/p: (Will display the current time every second in the format HH:MM:SS AM/PM)

    //14. Countdown Timer

    let count = 10;
    let timer = setInterval(() => {
        console.log(count);
        count--;
        if (count < 0) {
            clearInterval(timer);
            console.log("Time Up");
        }
    }, 1000);
    //o/p: (Will display countdown from 10 to 0 every second, then display "Time Up")

    //15. Fake API Product Viewer (Fetch API)

    let api = "https://fakestoreapi.com/products";
    fetch(api)
        .then((data) => {
            return data.json();
        })
        .then((products) => {
            products.forEach((product) => {
                console.log("Product Name :", product.title);
                console.log("Price :", product.price);
                console.log("Image :", product.image);
            });
        })
        .catch((error) => {
            console.log("Error :", error);
        })
        .finally(() => {
            console.log("API Request Completed");
        });//o/p: (Will display product details from the API, or an error message if the request fails, followed by "API Request Completed")


    //16. Employee Dashboard (Reduce)

    let employees = [
        { name: "Arun", salary: 25000 },
        { name: "Kavin", salary: 40000 },
        { name: "Ravi", salary: 55000 },
        { name: "Rahul", salary: 30000 }
    ];
    let totalSalary = employees.reduce((total, employee) => {
        return total + employee.salary;
    }, 0);
    let averageSalary = totalSalary / employees.length;
    let highestSalary = employees.reduce((highest, employee) => {
        return employee.salary > highest ? employee.salary : highest;
    }, 0);
    console.log("Total Salary :", totalSalary);
    console.log("Average Salary :", averageSalary);
    console.log("Highest Salary :", highestSalary);
    //o/p:Total Salary : 150000
    //o/p:Average Salary : 37500
    //o/p:Highest Salary : 55000

    //17. Online Food Order

    let menu = [
        { name: "Pizza", price: 250 },
        { name: "Burger", price: 150 },
        { name: "Shawarma", price: 120 },
        { name: "Fries", price: 100 }
    ];
    let order = [];
    order.push(menu[0]);
    order.push(menu[1]);
    console.log("Added Items :", order);
    order.pop();
    console.log("After Removing Item :", order);
    console.log("Total Items :", order.length);
    let totalBill = order.reduce((total, item) => {
        return total + item.price;
    }, 0);
    console.log("Food Bill :", totalBill);
    //o/p:Added Items : [ { name: 'Pizza', price: 250 }, { name: 'Burger', price: 150 } ]
    //o/p:After Removing Item : [ { name: 'Pizza', price: 250 } ]
    //o/p:Total Items : 1
    //o/p:Food Bill : 250

//18. Bank Account

let account = {
    accountHolder: "Rahul",
    balance: 5000
};
function deposit(amount) {
    account.balance = account.balance + amount;
    console.log("Deposit :", amount);
}
function withdraw(amount) {
    if (amount <= account.balance) {
        account.balance = account.balance - amount;
        console.log("Withdraw :", amount);
    } else {
        console.log("Insufficient Balance");
    }
}
function checkBalance() {
    console.log("Account Holder :", account.accountHolder);
    console.log("Current Balance :", account.balance);
}
checkBalance();
deposit(2000);
withdraw(1000);
checkBalance();
//o/p:Account Holder : Rahul
//o/p:Current Balance : 5000
//o/p:Deposit : 2000
//o/p:Current Balance : 7000
//o/p:Withdraw : 1000
//o/p:Current Balance : 6000    

//19. To-Do List

let tasks = [];
function addTask(task) {
    tasks.push(task);
    console.log("Task Added :", task);
}
function deleteTask(index) {
    tasks.splice(index, 1);
    console.log("Task Deleted");
}
function updateTask(index, newTask) {
    tasks[index] = newTask;
    console.log("Task Updated");
}
function showTasks() {
    console.log("All Tasks :");
    tasks.forEach((task, index) => {
        console.log(`${index + 1}. ${task}`);
    });
}
addTask("Learn JavaScript");
addTask("Practice Arrays");
addTask("Complete Task");
showTasks();
updateTask(1, "Practice Higher Order Functions");
showTasks();
deleteTask(0);
showTasks();
//o/p:Task Added : Learn JavaScript
//o/p:Task Added : Practice Arrays
//o/p:Task Added : Complete Task
//o/p:All Tasks :
//o/p:1. Learn JavaScript
//o/p:2. Practice Arrays
//o/p:3. Complete Task
//o/p:Task Updated
//o/p:All Tasks :
//o/p:1. Learn JavaScript
//o/p:2. Practice Higher Order Functions
//o/p:3. Complete Task
//o/p:Task Deleted
//o/p:All Tasks :
//o/p:1. Practice Higher Order Functions
//o/p:2. Complete Task

//20. Mini E-Commerce Product Management

let products = [];
function addProduct(name, price, category, stock) {
    let product = {
        name: name,
        price: price,
        category: category,
        stock: stock
    };
    products.push(product);
    console.log(`${name} added successfully`);
}
function searchProduct(name) {
    let product = products.find((currentProduct) => {
        return currentProduct.name === name;
    });
    if (product) {
        console.log("Product Found :", product);
    } else {
        console.log("Product Not Found");
    }
}
function filterCategory(category) {
    let result = products.filter((product) => {
        return product.category === category;
    });
    console.log("Products in", category, ":");
    result.forEach((product) => {
        console.log(product.name);
    });
}
function totalStock() {
    let stock = products.reduce((total, product) => {
        return total + product.stock;
    }, 0);
    console.log("Total Stock :", stock);
}
function inventoryValue() {
    let value = products.reduce((total, product) => {
        return total + product.price * product.stock;
    }, 0);
    console.log("Total Inventory Value :", value);
}
addProduct("Laptop", 50000, "Electronics", 5);
addProduct("Mouse", 500, "Accessories", 10);
addProduct("Keyboard", 1000, "Accessories", 8);
addProduct("Mobile", 20000, "Electronics", 4);
console.log(products);
searchProduct("Laptop");
filterCategory("Electronics");
totalStock();
inventoryValue();
//o/p:Laptop added successfully
//o/p:Mouse added successfully
//o/p:Keyboard added successfully
//o/p:Mobile added successfully
//o/p:[
//o/p:  { name: 'Laptop', price: 50000, category: 'Electronics', stock: 5 },
//o/p:  { name: 'Mouse', price: 500, category: 'Accessories', stock: 10 },
//o/p:  { name: 'Keyboard', price: 1000, category: 'Accessories', stock: 8 },
//o/p:  { name: 'Mobile', price: 20000, category: 'Electronics', stock: 4 }
//o/p:]
//o/p:Product Found : { name: 'Laptop', price: 50000, category: 'Electronics', stock: 5 }
//o/p:Products in Electronics :
//o/p:Laptop
//o/p:Mobile
//o/p:Total Stock : 27
//o/p:Total Inventory Value : 270000
