 alert('Hello world!')
 alert('Error! please enter a valid address')
 alert('Welcome to JS land...\n Happy coding!')
 alert('Welcome to JS Land...')
 alert('Happy Coding!')
 alert('Hello..I can run JS through my web browsers console')

var userName;
var myName =("Sumbal");
var message =("hello world");
alert(message);
var studentName=("Johne doe");
alert(studentName);
var age=("15 year old")
alert(age);
var message=("Certified Mobile Application Development")
alert(message);
var foodName=("PIZZA\nPIZZ\nPIZ\nPI\nP")
alert(foodName);
var emailName=("My email address is example@example.com")
alert(emailName);
var message=("I am trying to learn from the Book a smarter way to learn JavaScript")
alert(message);

var myAge;
var age=("I am 15 years old")
alert(age);
var message=("You have visited this site 14 times")
alert(message);

var userName;
var myName=("John")
alert(myName);
var $price=("240+300")
alert($price)
var _total;
var _total=("540$");
alert(_total)

Illegal Variable Names:
        var 1stUser;
        var user-name;
        var var;
        var user name;
        var @user;

    var num1 = 3;
    var num2 = 5;
    var sum = num1 + num2;
    console.log("Sum of " + num1 + " and " + num2 + " is:" + sum)


    var sub = num1 - num2;
    var mul = num1 * num2;
    var div = num1 / num2;
    var mod = num1 % num2;

     console.log("Subtraction of " + num1 + " and " + num2 + " is " + sub )
     console.log("Multiplication of " + num1 + " and " + num2 + " is " + mul )
     console.log("Division of " + num1 + " and " + num2 + " is " + div )
     console.log("Modulus of " + num1 + " and " + num2 + " is " + mod );

    var a = 10;
  console.log("value of a is:" + a)
  ++a;
  console.log("value of ++a is:" + a)
  console.log("Now the value of a is:" + a)
  --a;

  console.log("Value of --a is:" + a)
  console.log("Now the value of a is:" + a)
  a--;

  console.log("Value of a-- is:" + a)
  console.log("Now the value of a is:" + a)

  var a=2, b=1;
  var result = --a - --b + ++b + b--;
  console.log("--a is:" + --a)
  console.log("--a - --b: " +(--a - --b));
  console.log("--a - --b + ++b: " + (--a - --b + ++b))
  console.log("--a - --b + ++b + b--: " + (--a - --b + ++b + b--))
  console.log("a is: " + a)
  console.log("b is: " + b)
   console.log("result is: " + result)


   var message = "Thanks for your input!";
   alert(message);


  var Name = 'Sumbal'
  var F_name = 'Farooq'
 console.log(message + userName + fathername);

var campus='dha';
var course='Modern Web and App';
alert('campus' + 'course');

var user=prompt("Enter Your Name")
console.log("hello, ${user}!")
alert('Hello, ${user}')

var First_name= prompt("What is your name?");
if (First_name  == "Sumbal") {
  console.log("you are allowed")
}
else (First_name == "Sara") {
console.log('you are not allowed')
}

var First_name = prompt("What is your name?");

if (First_name == "Shumaill") {
    console.log("you are allowed");
} else if (First_name == "Sara") {
    console.log("you are not allowed");
} else {
    console.log("Name not recognized"); // Optional: agar koi aur naam likhe
}

var age = prompt("How old are you?");

if (age == 20) {
  console.log('You are eligible');
} else if (age == 26) {
  console.log('You are not eligible');
}


var letter= prompt('Enter a Letter')
if (letter == 'A'){
  console.log('ASCII code A=65')
}

if (letter == 'Z'){
  console.log('ASCII code Z=90')
}
if (letter == 'a'){
  console.log('ASCII code a=97')
}

if (letter == 'z'){
  console.log('ASCII code z=122')
}

var a = prompt("Rightside:");
var b = prompt("Leftside:");

if (a > b) {
  console.log(a + "25");
} else if (b > a) {
  console.log(b + " 25");
} else {
  console.log("50");
}

var studentName = ['sana','Sobia','Sara', 'muzammil']
var age = [1,2,4,6,8,9,5,43]
var bool = [true,false,true,false]
var data = ['ali',20,'matric',true]
console.log(age.length)
var studentName = ['sana','admin','sania']
studentName[3] = 'ali'

console.log(studentName)
studentName.pop()
console.log(studentName)
studentName.push('hamza','muzammil')
console.log(studentName)
studentName.shift()
console.log(studentName)
studentName.unshift('danish')
console.log(studentName)
studentName.splice(2,0, 'muskan')
console.log(studentName)
studentName.splice(1,2,'nimra')
console.log(studentName)
var newArray = studentName.slice(1,4)
console.log(newArray)

var studentName = [];
var studentName = [];
var studentName = ['saba', 'muhammad','rabia','ali'];
console.log(studentName)
var numbers = [50, 29, 36, 44, 56];
console.log(numbers)
var bool = [true, false, true, true, false]
console.log(bool)
var mixedArray = ['Ali', 25, true]
console.log(mixedArray)
var education = ['SSC', 'HSC', 'BSC', 'BS', 'BCOM', 'MS', 'M.PHILL', 'PHD'];
console.log(education)
var studentName=['saba','Muhammad','rabia']
console.log(studentName)
var marks=[70,60,55]
console.log(marks)

console.log(studentName[0]+ ' is ' + marks[0]%)
console.log(studentName[1]+ ' is ' + marks[1])
console.log(studentName[2]+ ' is ' + marks[2])