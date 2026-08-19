// //1)Even or Odd

// const check = (num) => {
//     if(num % 2 === 0){
//         return "Even";
//     }
//     else{
//         return "Odd";
//     }
// }

// console.log(check(4));
// console.log(check(7));
// console.log(check(0));


// 2)Result Evaluator  Pass or Failsss

// function Resultevaluator (marks){
//     if(marks <0 || marks > 100){

//         console.log("Invalid marks");
//     return null;
//     }

//         if(marks >=50){
//             return "Pass";
//         }
//         else {
//             return "Fail";
//         }
//         }
    
//         console.log(Resultevaluator(75));
//         console.log(Resultevaluator(40));
//         console.log(Resultevaluator(120));

// 3) Maximum Finder - Largest of Three Numbers

//           const findmax = (a,b,c) =>{
//             if (a >= b && a >= c){
//                 return a;
//         }
//             else if (b >= a && b >= c){
//                   return b;
//                 }
//                 else{
//                     return c;
//                 }
//           }

//           console.log(findmax(10,25,15));
//           console.log(findmax(5,3,8));
//           console.log(findmax(9,9,2));
        

//         4)Accumulator - Sum from 1 to N

//         function sumTon(n){
//             let sum =0;

//             for(let i=1; i<=n; i++){
//              sum = sum +i;
//         }
//         return sum;
//     }
//         console.log(sumTon(5));
//         console.log(sumTon(10));


//          5)Multiplication Table Generator
 
//          function printTable(n){
//             for(let i=1; i<=10; i++)
//          {

         
//          console.log(n + "x"  + i + "=" +(n * i));
//         }
//     }
//         printTable(3);

      
//        6) Digit Count Number Length Finder 
       
//        function Digitcounts(n){
//           let count = 0;
//           while(n > 0){
//                n = Math.floor(n/10);
//                count++;
//           }
       
//        return count;
//      }
//      console.log(Digitcounts(1234));
//      console.log(Digitcounts(9));
//      console.log(Digitcounts(10000));

//      7)Number Reverser

//      function ReverseNumber(n){
//           let = reversed = 0;

//           while(n > 0){
//                let digit = n % 10;
//                reversed = reversed * 10 + digit;

//                n = Math.floor(n/10)
//           }
    
//        return reversed;
//      }
//       console.log(ReverseNumber(1234));
//       console.log(ReverseNumber(500));
//       console.log(ReverseNumber(91));



//      8)Factorial Engine 

//        function factorial(n){
//           let result =1;
//           for(let i=1; i<=n; i++){
//                result = result * i; 
//           }
//             return result;

//        }
//        console.log(factorial(5));
//        console.log(factorial(3));
//        console.log(factorial(1));

 
//      9)Prime Validator 

//      function isPrime(n) {
//     if (n < 2) {
//         return false;
//     }

//     for (let i = 2; i < n; i++) {
//         if (n % i === 0) {
//             return false;
//         }
//     }

//     return true;
// }

// console.log(isPrime(7));  
// console.log(isPrime(10)); 
// console.log(isPrime(2)); 


// //10)Pttern Builder - Star Triangle

// function printPattern(n) {
//     for (let i = 1; i <= n; i++) {
//         let stars = "";

//         for (let j = 1; j <= i; j++) {
//             stars = stars + "*";
//         }

//         console.log(stars);
//     }
// }

// printPattern(4);




          


        


    





