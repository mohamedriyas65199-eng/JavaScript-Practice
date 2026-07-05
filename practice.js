// 01.Arithmetic operations
let num1=20;
let num2=10;

console.log("Addition:",num1+num2);
console.log("Subtraction:",num1-num2);
console.log("Multiplication:",num1*num2);
console.log("Division:",num1/num2);
console.log("Modulus:",num1%num2);

// 02.Even or Odd

let number=17;
if(number%2 === 0){
    console.log("Even");
}
else{
    console.log("Odd");
}

// 03.Largest Number

let a=52;
let b=52;

if(a>b){
    console.log(a,"is larger number");
}
else if(b>a){
    console.log(b,"is larger number");
}
else{
    console.log("Both are equal");
}

// 04.Grade Calculator

let marks=49;
if(marks>=90 && marks<100){
    console.log("Grade:A");
}
else if(marks>=80 && marks<89){
    console.log("Grade:B");
}
else if(marks>=65 && marks<79){
    console.log("Grade:C");
}
else if(marks>=50 && marks<64){
    console.log("Grade:D");
}
else{
    console.log("Fail");
}

// 05.Day Finder

let day=0;

switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Wrong Day!!");                            
}

// 06.Print Numbers Using Loops

for(let i=1;i<=10;i++){
    console.log(i);
}

// Using while loop
let i=1;
while(i<=10){
    console.log(i);
    i++;
}

// 07.Check Voting Eligibility

function checkEligibility(age){
    if(age>18){
        console.log("Eligibilty To Vote");
    }
    else{
        console.log("Not Eligible");
    }
}
checkEligibility(15);

// 08.Array Operations

let arr=["Apple","Orange","Mango"];
console.log(arr);

arr.push("Banana");
arr.shift();
console.log("Updated Array:",arr);

// 09.Sum of Array Elements

let arr=[10,20,30,40,50];
let sum=0;
for(let i=0;i<arr.length;i++){
    sum=sum+arr[i];
}
console.log("Sum:",sum);

// 10.Print Students Details Using Object

let student = {
    name: "Mohamed Riyas",
    age: 22,
    course: "Full Stack Development",
    city: "Chennai"
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Course:", student.course);
console.log("City:", student.city);