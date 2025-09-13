console.log("JavaScript connected")

// *************************ASSIGNMENT 11 CHAPTER 21 - 25****************************\

// ****************************QUESTION 1*********************************

// var firstName = prompt("Enter your First Name.")
// var lastNme = prompt("Enter Your Last Name")
// var fullName = firstName + " " + lastNme
// alert("Hello! " + fullName + " Have a good day")

// ****************************QUESTION 2 *********************************

// var phoneModel = prompt("Your Favorite Mobile Phoen Model is ? ")
// var display = document.write("My Favorite Mobile PHone model is " + phoneModel + "<br/>")
// var length = phoneModel.length
// var displayLength = document.write("Legnth of the string is " + length)


// ****************************QUESTION 3 *********************************

// var textChar = "Pakistani";

// document.write("String : " + textChar + "<br/>")

// for (var i = 0 ; i < textChar.length ; i++) {
//     if (textChar[i] === "n") {
//         document.write("Index of n is " + textChar.indexOf("n"));
//         break;
//     }
// }

// ****************************QUESTION 4 *********************************

// var word = "Hello World";
// document.write("String : " + word + "<br/>");

// var lastIndex = -1;

// for (var i = 0; i < word.length; i++) {
//     if (word[i] === "l") {
//         lastIndex = i;
//     }
// }
// document.write("Last index of 'l' is " + lastIndex);

// ****************************QUESTION 5 *********************************


// var textChar = "Pakistani";

// document.write("String : " + textChar + "<br/>")
// document.write("Index of 3rd i is " + textChar[3])


// ****************************QUESTION 6 *********************************

// var firstName = prompt("Enter your First Name.")
// var lastNme = prompt("Enter Your Last Name")
// var fullName = firstName + " " + lastNme
// alert("Hello! " + fullName + " Have a good day")

// ****************************QUESTION 7 *********************************

// var text = "Heydrabad";
// var updated = text.replace("Heydrabad" , "Islamabad")
// document.write ("City : " + text + "<br/>")
// document.write ("After Replacement: " + updated)  

// ****************************QUESTION 8 *********************************

// var message = "Ali and Sami are best friends. They play cricket and football together."; 
// var andReplace = message.replace("and" , "&");
// document.write("Original Message is : " + message + "<br/>");
// document.write("And Replace with & message is " + andReplace)

// ****************************QUESTION 9 *********************************

// var stringDigit = "472";
// document.write("Value is : " + stringDigit + "<br/>");
// document.write("Type of : " + typeof(stringDigit) + "<br/><br/><br/>");

// var numberDigit = Number(stringDigit)

// document.write("Value is : " + numberDigit + "<br/>");
// document.write("Type of : " + typeof(numberDigit) );

// ****************************QUESTION 10 *********************************

// var userInput = prompt ("enter a word");
// var capital = userInput.toUpperCase()
// document.write("User Input is " + userInput + "<br/>");
// document.write("User Input in Capital Form " + capital );

// ****************************QUESTION 11 *********************************

// var input = "javascript";
// var lowercase = "abcdefgijklmnopqrstuvwxyz";
// var uppercase = "ABCDEFGHIJKLMOPQRSTUVWXYZ";
// var result = " ";

// for (var j = 0 ; j <lowercase.length ; j++) {
//     if (input[0] === lowercase[j]){
//         result += uppercase[j];
//         break;
//     }
//     if (result === " " ){
//         result = input [0] ;
//     }
// }
// for (var i = 0 ; i < input.length ; i++) {
//     var char = input[i];
//     var found = False
//     for (var j = 0 ; j < uppercase.length; j++){
//         if (char === lowercase[j]) {
//             result += uppercase[j];
//             found = True ;
//             break;
//         }
//     }
//     if (found) {
//         result += char; 
//     }
    
// }
// document.write(result)


// ****************************QUESTION 12 *********************************

// var num = 35.36 ; 
// document.write("Value is : " + num + "<br/>");
// document.write("Type of : " + typeof(num) + "<br/><br/><br/>");

// var str = num.toString()
// document.write("Value is : " + str + "<br/>");
// document.write("Type of : " + typeof(str) );

// ****************************QUESTION 13 *********************************

// var userName = prompt("enter any word")

// if(userName.includes("@" , "." , "," , "!") ) {
//     alert("Invalid Entry")
// } else {
//     alert("Valid Entry")
// }

// ****************************QUESTION 14 *********************************

// var array = ["cake" , "apple pie" , "cookie" , "chips" , "patties"];
// var userEntry = prompt("Enter a thing name");
// var userEntryConvert = userEntry.toLowerCase()
// var index = array.indexOf(userEntryConvert)

// if(userEntryConvert.includes(array) ) {
//     alert( userEntryConvert + " is available at index " + index + " in our bakery")
// } else {
//     alert("We are sorry. " + userEntryConvert + " is not avalilbe in our bakery")
// }

// ****************************QUESTION 15 *********************************

// var password = prompt("Enter a passowrd \n Password contains \n alphabets and numbers  \n not start with a number \n at least 6 characters \n");

// var letter = false;
// var numebr = false;

// if (password.length <6) {
//     alert("Your password length is short")
// } else if (password[0] >= "0" && password[0] <= "9") {
//     alert("Donot start password with numbers")
// } else {
//     for (var i = 0 ; i < password.length; i++) {
//         var character = password[i];
//         if ((character >= "a" && character <= "z") || (character >= "A" && character <= "Z")) {
//             letter = true;
//         } else if(character>="0" && character <="9") {
//             number = true;
//         }
//     }
//     if (letter && number) {
//         alert("Password Valid & Accepted  Sir / Madam")
//     } else {
//         alert("password is invalid")
//     }
// }

// // ****************************QUESTION 16 *********************************

// var university = "University of Karachi"; 

// var splitUni = university.split("")
// document.write(splitUni + "<br/><br/><br/>") ; 

// for (var i=0 ; i < university.length ; i++) {
//     document.write(splitUni[i] + "<br/>")
// }

// ****************************QUESTION 17 *********************************

// var userInput =prompt ("Enter a word")

// var lastCharacter = userInput [userInput.length - 1];

// document.write ("user input " + userInput +  "<br/>")
// document.write ("laster Character " + lastCharacter)

// ****************************QUESTION 18 *********************************

// var sentence = "the quick brown fox jumps over the lazy dog"
// var find = "the";
// var count = 0;

// for (i=0 ; i<sentence.length - find.length ; i++) {
//     if (find.includes(sentence[i])) {
//         count ++
//     }
// }
// console.log(count)

// *************************ASSIGNMENT 12 CHAPTER 26 - 30****************************\


// ****************************QUESTION 1 *********************************

// var postInt = prompt("Enter an (+ve) integer")
// var num = Number(postInt)
// var roundOff = Math.round(postInt)
// var floor = Math.floor(postInt)
// var ciel = Math.ceil(postInt)

// document.write("Number is " + num + "<br/>")
// document.write("Round Off Value is " + roundOff + "<br/>")
// document.write("Floor Value is " + floor + "<br/>")
// document.write("Ceil Value is " + ciel)

// ****************************QUESTION 2 *********************************

// var postInt = prompt("Enter an (-ve) integer")
// var num = Number(postInt)
// var roundOff = Math.round(postInt)
// var floor = Math.floor(postInt)
// var ciel = Math.ceil(postInt)

// document.write("Number is " + num + "<br/>")
// document.write("Round Off Value is " + roundOff + "<br/>")
// document.write("Floor Value is " + floor + "<br/>")
// document.write("Ceil Value is " + ciel)

// ****************************QUESTION 3 *********************************

// var absVal = -4
// var ciel = Math.round(absVal)
// document.write("Absolute value of " + absVal + " is " + ciel)



// ****************************QUESTION 4 *********************************

// var randomNum = Math.floor(Math.random() * 10)
 
// document.write("Random Dice Value is " + randomNum + "<br/>")
// document.write("Random Dice Value is " + randomNum)

// ****************************QUESTION 5 *********************************

// var randomNum = Math.floor(Math.random() * 10)

// var ans = document.write(randomNum + "<br/>")

// if (randomNum === 1) {
//     document.write("Random coin value : Heads")
// } else if( ans === 2) {
//     document.write("Random Coin value : Tails")
// } else {
//     document.write("Value not comes")
// }


// ****************************QUESTION 6 *********************************

// var randomNum = Math.floor(Math.random() * 100)
// document.write("Random Number Between 1 & 100 is " + randomNum)

// ****************************QUESTION 7 *********************************

// var age = prompt ("Enter Your Age in kg");

// var ageNum = parseFloat(age)
// document.write("Ther weight of use is " + ageNum + " Kilograms")

// ****************************QUESTION 8 *********************************

// var secretNum = Math.random()
// var userNum = prompt ("Enter a number in b/t 1 to 9")

// if (secretNum === userNum) {
//     document.write("You Won Congratz")
// } else {
//     document.write("Try Again")
// }


