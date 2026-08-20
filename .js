//1)Looping Through an Array
//goal
// Creat on array and print all values using four different loops:
//for loop
//forEach
//for of
//for in

//sample Data 
//const numbers =[10,20,30,40];

// for loop
// const Num =[10,20,30,40];

// for(let i=0; i < Num.length;i++){
//     console.log(Num[i]);
// }

//for Each loop

// const Num =[10,20,30,40];
// Num.forEach((value ) => {
//     console.log(value);
// });

//for of loop
// const Num =[10,20,30,40];
// for(let item of Num){
//     console.log(item);
// }

//for in Loop
// const Num =[10,20,30,40];
// for(let item in Num){
//      console.log(Num[item]);
// }


//2) Loop Through an Object 
//Goal
//Creat an object and display all keys and values using a for..in loop.
//sample Data
//const student ={
//name:"Bala",
//age:21,
//grade:"A"
//};
 
// const student ={
// name:"Bala",
// age:21,
// grade:"A"
// };

// for(let key in student){
//     console.log(key,student[key]);
// }


//3) Using map()
//Goal
//Creat a new array where each number is reduced by 10.
//sample Data
//const marks=[50,60,70,80];

//instructions 
//using map() to subtract 10 from each value
//Expected output 
//[40,50,60,70]

// const marks =[50,60,70,80];
// const result = marks.map(function (mark){
//     return mark-10;
// });
//  console.log(result);


//4)Using filter()
//Goal
//Return numbers greater than 10.
//Sample values = [5,12,8,25,3,15];
//Instructions 
//use filter() to keep only numbers greater than 10.
//Expected Output
//[12,25,15]


// const values = [5,12,8,25,3,15];

// const result =values.filter(function (value){
//     return value > 10;
// });
// console.log(result);


//5) Using Reduce()
//Goal 
//find the total sum of all numbers in an array
//Sample Data 
//Const nums =[5,10,15,20];

//Instructions 
//Use reduce() to calculate the total.

//Expected Output
//50

// const nums = [5,10,15,20];
// const total = nums.reduce((sum, num) => sum + num, 0);
// console.log(total);




























