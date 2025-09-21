// let sum_of_nums = 0;

// for (let i = 1; i <= 100; i++) {
//   sum_of_nums += i;
// }

// console.log(sum_of_nums);

// let product = 1;

// for (let i = 500; i <= 1200; i++) {
//   if (i % 12 == 0) {
//     product *= i;
//   }
// }

// console.log(product);
//write a program to print multiples of 7 between 100 and 200

// for (let i = 100; i <= 200; i++) {
//   if (i % 7 == 0) {
//     console.log(i);
//   }
// }

// write a program to find sum of elements in a number
// ex-3546
// o/p - 3 + 5 + 4 + 6

// let num = 3546;
// let sum = 0;
// while (num > 0) {
//   let remainder = num % 10;
//   sum += remainder;
//   num = Math.floor(num / 10);
// }

// console.log(sum);
//  console.log(Math.ceil(3456.34)); ans--3457
// console.log(Math.floor(3456.34));ans--3456

// write a program to find sum of even and odd elements in a number
// ex :3546
// even -4+6=10
// odd - 3+5=8

// let num = 3546;
// let even_num_sum = 0;
// let odd_num_sum = 0;
// while (num > 0) {
//   let remainder = num % 10;
//   if (remainder % 2 == 0) {
//     even_num_sum += remainder;
//   } else {
//     odd_num_sum += remainder;
//   }
//   num = Math.floor(num / 10);
// }

// console.log(`Even numbers sum: ${even_num_sum}`);
// console.log(`Odd numbers sum : ${odd_num_sum}`);

// Write a program to find whether given is prime or composite
// let num = 3;
// let factors_count = 0;
// for (let i = 1; i <= 12; i++) {
//   if (num % i == 0) {
//     factors_count += 1;
//   }
// }

// if (factors_count == 2) {
//   console.log("It is a prime number");
// } else {
//   console.log("It is a composite number");
// }

// Write a program to accept two integers and check whether they are equal or not?

// let a = 12;
// let b = 13;

// if (a === b) {
//   console.log("Given numbers are equal");
// } else {
//   console.log("Given numbers are not equal");
// }

// let result =
//   a === b ? "Given numbers are equal" : "Given numbers are not equal";
// console.log(result);

// Write a program to check whether a number is divisible with another number or not?
// let a = 12;
// let b = 13;

// let result = a % b == 0 ? "Divisible" : "Not divisible";
// console.log(result);

// Write a program to determine whether person is eligible for casting vote or not?
// let age = 20;
// let result = age >= 18 ? "Eligible" : "Not eligible";

// Write a Program to check whether number is even or odd?
// let num = 20;
// let result = num % 2 == 0 ? "Even" : "Odd";
// console.log(result)

//How to check number is +Ve,-Ve or Zero?
// let num = 0;
// if (num > 0) {
//   console.log("Positive");
// } else if (num < 0) {
//   console.log("Negative");
// } else {
//   console.log("Zero");
// }

//How to check which number is bigger among 3 numbers?
// let a = 10;
// let b = 20;
// let c = 30;
// if (a > b && a > c) {
//   console.log(`${a} is bigger among ${b} and ${c}`);
// } else if (b > c) {
//   console.log(`${b} is bigger among ${a} and ${c}`);
// } else {
//   console.log(`${b} is bigger among ${a} and ${c}`);
// }
//How to check which number is bigger among 2 numbers?
// let a = 10;
// let b = 20;

// let result = a > b ? `A is bigger` : `B is bigger`;
// console.log(result);

// Write a Js program whether year is a leap year or not?
// let year = 2025;

// if (year % 4 == 0 && year % 100 !== 0) {
//   console.log("Leap year");
// } else if (year % 400 == 0) {
//   console.log("Leap year");
// } else {
//   console.log("Not a leap year");
// }

// Write a program to check whether number is a Buzz number or not?
// let number = 9;

// if (number % 7 == 0 || number % 10 == 7) {
//   console.log("Buzz number");
// } else {
//   console.log("Not a buzz number");
// }

// Write a Program whether person is a kid, Teenage, adult or old age based on age?

// let age = 10;
// if (age <= 10) {
//   console.log("Kid");
// } else if (age <= 20) {
//   console.log("Teenage");
// } else if (age > 20) {
//   console.log("Adult");
// } else {
//   console.log("Old");
// }

// Write a Java program to display week day name from 1 to 7?

// let day = 1;
// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   case 6:
//     console.log("Saturday");
//     break;
//   case 7:
//     console.log("Sunday");
//     break;
// }

// Write a Program to display wish message to end user based on time?
// let time = 6;

// if (time > 4 && time < 11) {
//   console.log("Good Morning");
// } else if (time > 12 && time < 16) {
//   console.log("Good Afternoon");
// } else if (time >= 16 && time < 21) {
//   console.log("Good evening");
// } else {
//   console.log("Good Night");
// }

// Write a Program display pass or fail to user based on marks?
// let marks = 35;
// if (marks >= 35) {
//   console.log("Pass");
// } else {
//   console.log("Fail");
// }
// Write a program to display a suitable message according to temperature state below?
// Temp < 0 then Freezing weather
// Temp 0-10 then Very Cold weather
// Temp 10-20 then Cold weather
// Temp 20-30 then Normal weather
// Temp 30-40 then Hot weather
// Temp >=40 then Very Hot weather

// let temp = 22;
// if (temp < 0) {
//   console.log("Freezing Weather");
// } else if ((temp >= 0 && temp < 10) {
//   console.log("Very Cold weather");
// } else if (temp >= 10 && temp < 20 ) {
//   console.log("Cold weather");
// }else if(temp >= 20 && temp < 30) {
//     console.log("Hot Weather")
// }else{
//     console.log("Very Hot Weather")
// }

// Write a program to price per copy and total price for printed copies?
// Chart prices
// 	0 – 99: $0.30 per copy
// 	100 – 499:  $0.28 per copy
// 	500 – 799: $0.27 per copy
// 	800 – 1000: $0.26 per copy
// 	Over 1000: $0.25 per copy

// let num = 12;
// let factors = 0;
// for (let i = 2; i <= Math.floor(num / 2); i++) {
//   if (num % i == 0) {
//     factors++;
//   }
// }

// if (factors > 0) {
//   console.log("Not a Prime");
// } else {
//   console.log("Prime");
// }

// let num = 1;
// let factors = 0;
// num = Math.floor(Math.sqrt(num));
// for (let i = 2; i <= num; i++) {
//   if (num % i == 0) {
//     factors++;
//   }
// }

// if (factors > 0) {
//   console.log("Not a Prime");
// } else {
//   console.log("Prime");
// }

// let num = 100;
// let flag = false;
// for (i = 2; i <= Math.floor(Math.sqrt(num)); i++) {
//   if (num % i == 0) {
//     flag = true;
//     break;
//   }
// }

// if (flag) {
//   console.log("Not a prime");
// } else {
//   console.log("Prime");
// }

// let num = -101;
// let flag = false;

// if (num <= 1) {
//   console.log("Enter a Valid Number");
// } else {
//   for (i = 2; i <= Math.floor(Math.sqrt(num)); i++) {
//     if (num % i == 0) {
//       flag = true;
//       break;
//     }
//   }

//   if (flag) {
//     console.log("Not a prime");
//   } else {
//     console.log("Prime");
//   }
// }

// let number = 123;

// let output = 0;

// while (number > 0) {
//   let remainder = number % 10;
//   output = output * 10 + remainder;
//   number = Math.floor(number / 10);
// }

// console.log(output);

// let num = 12321;

// let number = 12321;

// let reversed_number = 0;

// while (number > 0) {
//   let remainder = number % 10;
//   reversed_number = reversed_number * 10 + remainder;
//   number = Math.floor(number / 10);
// }

// if (num == reversed_number) {
//   console.log("palindrome");
// } else {
//   console.log("Not a palindrome");
// }

// let num1 = 3;
// let num2 = 7;

// let sum = 0;
// for (let i = 1; i <= num1; i++) {
//   sum += num2;
// }

// console.log(sum);

// let num = 2;
// let n = 3;
// let primes_count = 0;
// while (num > 0) {
//   let flag = 0;
//   for (let i = 2; i <= Math.floor(Math.sqrt(num)); i++) {
//     if (num % i == 0) {
//       flag = 1;
//       break;
//     }
//   }

//   if (flag == 0) {
//     primes_count++;
//   }

//   if (primes_count == n) {
//     console.log(num);
//     break;
//   }

//   num++;
// }

// let n = 9;

// if (n == 0 || n == 1) {
//   console.log(n);
// } else {
//   let previous_num = -1;

//   let accumulation_num = 1;

//   for (let i = 0; i < n; i++) {
//     let fibbo_num = previous_num + accumulation_num;
//     console.log(fibbo_num);
//     previous_num = accumulation_num;
//     accumulation_num = fibbo_num;
//   }
// }

// let number = 1;
// let n = 3;
// let primes_count = 0;
// while (number > 0) {
//   let factors = 0;
//   for (let i = 2; i <= Math.floor(Math.sqrt(number)); i++) {
//     if (number % i == 0) {
//       factors++;
//     }
//   }

//   if (factors == 0) {
//     primes_count++;
//   }

//   if (primes_count == n) {
//     console.log(number);
//     break;
//   }

//   number++;
// }

// let num = 5;
// let count = 1;

// for (let i = 1; i <= num; i++) {
//   let pattern = "";
//   for (let j = 1; j <= num; j++) {
//     if (i == 1 || i == num || j == 1 || j == num) {
//       pattern += count + " ";
//       count++;
//     } else {
//       pattern += "  ";
//     }
//   }
//   console.log(pattern);
// }

// let char = 69;
// let num = 5;

// for (let i = 1; i <= num; i++) {
//   let pattern = "";
//   for (let j = 0; j < num - i + 1; j++) {
//     pattern += String.fromCharCode(char - j) + " ";
//   }
//   console.log(pattern);
// }

// let char = 69;
// let num = 5;

// for (let i = 1; i <= num; i++) {
//   pattern = "";
//   for (j = 0; j < i; j++) {
//     pattern += String.fromCharCode(char - j) + " ";
//   }
//   console.log(pattern);
// }

// let num = 5;
// let stars = "";
// for (let i = 1; i < num; i++) {
//   stars += "*";
//   spaces = "";
//   if (i >= 1 && i < num) {
//     for (let j = 1; j <= 2 * num - 2 * i - 1; j++) {
//       spaces += " ";
//     }
//   }

//   console.log(stars + spaces + stars);
// }

// let star_string = "";
// for (let i = 1; i <= 2 * num - 1; i++) {
//   star_string += "*";
// }

// console.log(star_string);

// for (let l = 1; l < num; l++) {
//   let bottom_spaces = "";
//   for (let m = 1; m <= 2 * num - (2 * num - 2 * l + 1); m++) {
//     bottom_spaces += " ";
//   }

//   let bottom_stars = "";
//   for (let n = 1; n < num - l + 1; n++) {
//     bottom_stars += "*";
//   }

//   console.log(bottom_stars + bottom_spaces + bottom_stars);
// }

// let num = 3456;
// let sum = 0;

// while (num > 0) {
//   let remainder = num % 10;
//   sum += remainder;
//   num = Math.floor(num / 10);
// }

// console.log(sum);

// let char = 69;
// let num = 5;
// for (let i = 1; i <= num; i++) {
//   let pattern = "";
//   for (let j = 0; j < num - i + 1; j++) {
//     pattern += String.fromCharCode(69 - j) + " ";
//   }

//   console.log(pattern);
// }

let num = 5;
let count = 1;

for (let i = 1; i <= num; i++) {
  let pattern = "";
  for (let j = 1; j <= num; j++) {
    if (i == 1 || i == num || j == 1 || j == num) {
      pattern += count + " ";
      count++;
    } else {
      pattern += " ";
    }
  }

  console.log(pattern);
}
