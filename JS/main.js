//  1. Personalized Greeting


// var name = prompt("Enter your name:");
// var age = Number(prompt("Enter your age:"));

// var birthYear = 2026 - age ;
// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);



// 2.currency converter

// var name = prompt ("Enter your name:")
// var age = Number (prompt("Enter your age:"));

// var birthYear = 2026 - age ;

// console.log ("Hello" + name + "! You are" + age + "years old and you were born around" + birthYear);



// var egp = Number(prompt("Enter amount in EGP:"));

// var usd = egp * 47.22;
// var eur = egp * 54.35;
// var gbp = egp * 61.95;

// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");



// 3. Even or Odd Checker


// var num = Number (prompt ("Enter a number:"));

// if (num % 2 === 0) {
//     console.log (num + "is an even number");

// }
// else {
//     console.log (num + "is an odd number");
// }


// 4. Time of Day Greeting

// var hour = 14;

// if (hour >= 0 && hour <= 11) {
//     console.log ("Good morning!");

// }
//  else if (hour >= 12 && hour <= 17){
//     console.log ("Good afternoon!");
    
// }
// else if (hour >= 18 && hour <= 23){
//     console.log ("Good evening!");
    
// }
 

// 5. Average Score Calculator


// var score1 = Number(prompt("Enter score 1:"));
// var score2 = Number(prompt("Enter score 2:"));
// var score3 = Number(prompt("Enter score 3:"));

// var average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//   console.log("Average: " + average + ", Status: Pass");
// } else {
//   console.log("Average: " + average + ", Status: Fail");
// }


// 6. Simple Calculator

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// var operator = prompt("Enter operator (+, -, *, /):");
// var result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     break;
//   case "-":
//     result = num1 - num2;
//     break;
//   case "*":
//     result = num1 * num2;
//     break;
//   case "/":
//     result = num1 / num2;
//     break;
//   default:
//     console.log("Invalid operator");
// }

// console.log(num1 + " " + operator + " " + num2 + " = " + result);



// 7. Multiplication Table

// var num = Number(prompt("Enter a number:"));

// for (var i = 1; i <= 10; i++) {
//   console.log(num + " x " + i + " = " + (num * i));
// }



// 8. Even Numbers Printer


// var output = "";

// for (var i = 2; i <= 10; i = i + 2) {
//   output = output + i;
// }

// console.log(output);



// 9. Factorial Calculator

// var fact = 1;

// for (var i = 1; i <= 5; i++) {
//   fact = fact * i;
// }

// console.log(fact);



// 10. Smallest Integer Finder

// var n = 1;

// while (n * n <= 50) {
//   n++;
// }

// console.log(n);



// 11. Value Swapper


// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);



// 12. Movie Access Checker

// var age = Number(prompt("Enter your age"));
// var hasTicket = prompt("Do you have a ticket? (yes/no):");

// var canEnter = (age >= 18) || (hasTicket === "yes");

// console.log("Access granted:" + canEnter);




// 13. Largest Number Finder


// var a = Number (prompt("Enter first number:"));
// var b = Number (prompt("Enter second number:"));
// var c = Number (prompt("Enter third number:"));

// if (a >= b){
//     if (a >= c){
//         console.log("Largest number is:" + a);
//     } else{
//         console.log("Largest number is:" +c);
//     }
//      } else{
//     if (b >= c){
//         console.log ("Largest number is:" +b);
//     }else {
//         console.log ("Largest number is:" + c);
//     }

// }


// 14. Salary Calculator

// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));

// var regular = 0;
// var overtime = 0;

// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
// } else {
//   regular = hours * rate;
//   overtime = 0;
// }

// var total = regular + overtime;

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);


// 15. BMI Calculator

// var weight = Number(prompt("Enter weight in kg:"));
// var height = Number(prompt("Enter height in meters:"));

// var bmi = weight / (height * height);
// var category;

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }

// console.log("BMI: " + bmi + " - " + category);




// 16. Shopping Cart Total


// var subtotal = Number(prompt("Enter purchase amount:"));
// var tax = subtotal * 0.10;
// var discount = 0;

// if (subtotal > 100) {
//   discount = subtotal * 0.05;
// }

// var finalPrice = subtotal + tax - discount;

// console.log("Subtotal: $" + subtotal + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);



//17. ATM Simulator



// var currentBalance = 500;
// var operation = Number(prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):"));

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + currentBalance);
//     break;
//   case 2:
//     var withdrawAmount = Number(prompt("Enter amount to withdraw:"));
//     currentBalance = currentBalance - withdrawAmount;
//     console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
//     break;
//   case 3:
//     var depositAmount = Number(prompt("Enter amount to deposit:"));
//     currentBalance = currentBalance + depositAmount;
//     console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
//     break;
//   default:
//     console.log("Invalid operation");
// }





// 18. FizzBuzz



// var result = "";

// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     result = result + "FizzBuzz ";
//   } else if (i % 3 === 0) {
//     result = result + "Fizz ";
//   } else if (i % 5 === 0) {
//     result = result + "Buzz ";
//   } else {
//     result = result + i + " ";
//   }
// }

// console.log(result);





// 19. Star Pattern Printer

// var rows = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {
//   var stars = "";
//   for (var j = 1; j <= i; j++) {
//     stars = stars + "*";
//   }
//   console.log(stars);
// }


// 20. Sum of Digits

// var num = prompt("Enter a number:");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);