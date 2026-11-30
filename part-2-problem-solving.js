/**
 * TODO: 
 * Outlined below are 2 questions. 
 * Complete the PEDAC for both! 
 * Make sure to use console.log as you test your code! 
 */

/**
 * Q1: Weekday Or Weekend? 
 * You will be given a random day generator.  
 * When the generator is a weekday log: "Let's go to school!"
 * However, when the generator is a weekend log: "Let's go play outside!" 
 * 
 * Note: 
 * monday, tuesday, wednesday, thursday, friday are all weekdays
 * saturday and sunday are weekends
 * 
 * P: Given a day of the week (string) determine whether you will go to school or play outside. 
 * E: 
 "monday" --> logs "Let's go to school!" 
 "saturday" --> logs "Let's go play outside!"
 Edge case: "thanksgiving day" --> logs "This is a holiday! Let's spend time with family!"
 ^ Students may have lost a point if no edge case was provided. 
 * D: input: strings; output: strings;
 * A: variables are initialized (given by instructor);
 if the day given is not a weekday we will assume it is a holiday and log: "This is a holiday! Let's spend time with family!"
 check if the day of the week given is saturday or sunday (Note: less conditions to check for this way but its ok if you checked for mon-fri first! No points were docked!)
   log: "Let's go play outside!"
 if it is not an edge case or a weekend, the day is a weekday
   log: "Let's go to school!" 
 * C: Write the code outside of the comment!
 */

const daysOfTheWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
//Changed the variable name to make it smaller and more relevant to code.
const currDay = daysOfTheWeek[Math.floor(Math.random() * 7)]

console.log(`The random day generator is: ${currDay}`);
// Note: some students lost points by not including the edge case! 
if(currDay !== "monday" && currDay !== "tuesday" && currDay !== "wednesday" && currDay !== "thursday" && currDay !== "friday" && currDay !== "saturday" && currDay !== "sunday"){
  console.log("This is a holiday! Let's spend time with family!");
} else if(currDay === "saturday" || currDay === "sunday"){
  console.log("Let's go play outside!");
} else {
  // Note: Some students did not include an else and points were docked because of that! 
  console.log("Let's go to school!");
}
// ^ do not forget your closing curly brace or you will have an error later on!
/**
 * Q2: Number to grade
 * Ms.Rendon forgot to convert the test scores to a letter grade, create a number to letter converter!
 * You will be given a random number generator from 0-100.  
 * Based on the number generated assign a letter grade to the student variable.
 * 
 * The following is the number to letter grade connversion: 
 * 95 - 100 -> A+ 
 * 85 - 95 -> A
 * 75 - 85 -> B
 * 65 - 75 -> C 
 * 55 - 65 -> D 
 * below 55 -> F
 * 
 * 
 * P: given a number representing a grade determine the letter grade for the student and assign the letter grade
 * E: 
 85 -> "A"; 
 30 -> "F"
 Edge case: Error -> "Please provide a number"
 * D: 
 input: number 
 output: string
 * A: 
check if the number is within the range of 95 and 100 
   reassign the value to be an A+
check if the number is within the range of 85 and 95 
   reassign the value to be an A
check if the number is within the range of 75 and 85 
   reassign the value to be an B
check if the number is within the range of 65 and 75 
   reassign the value to be an C
check if the number is within the range of 55 and 65 
   reassign the value to be an D
check if the number is below 55
   reassign the value to be an F
if the number is not within those ranges the value is not a number and should log an error
log the current student grade

 * C: Write the code outside of the comment!
 */

let studentGrade = Math.floor(Math.random() * 100)
let studentLetterGrade = null;

if(studentGrade >= 95 && studentGrade <= 100){
  studentLetterGrade = "A+";
} else if (studentGrade >= 85 && studentGrade < 95){
  studentLetterGrade = "A";
} else if (studentGrade >= 75 && studentGrade < 85){
  studentLetterGrade = "B";
} else if (studentGrade >= 65 && studentGrade < 75){
  studentLetterGrade = "C";
} else if (studentGrade >= 55 && studentGrade < 65){
  studentLetterGrade = "D";
} else if (studentGrade < 55){
  studentLetterGrade = "F";
} else {
  console.log("Please provide a number")
}
console.log(studentLetterGrade)


console.log(`The current number grade is: ${studentGrade}, the current letter grade is: ${studentLetterGrade}`)
