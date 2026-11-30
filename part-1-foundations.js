/**
 * TODO: 
 * Complete the tasks that the comments outline for you! 
 * Remember to use your resources but not AI! 
 */

// Initialize a variable named savings
let savings = null;
// Reassign savings to start off at 100 
savings = 100;
// add 50 the savings pile
savings += 50;
/*
Note: 
- If you wrote - savings = savings + 100 <-- this is technically correct, but you did lose like a point 
- If you wrote savings = 100 + 50; this is incorrect and lost 2 points 
- If you wrote savings = 100 or savings = 150; this is also incorrect, and you lost all 3 points for this task. 
*/
// add another 100 to the pile 
savings += 100;
// check the amount currently in savings 
console.log(savings);
/**
 * write a conditional statement:
 * if savings is more than 200: 
 *    add 200 more to savings and log the following: thank you mom, I now have ${total}
 * If it is not more than 200: 
 *    add 10 to savings and log the following: I will reach my goal... eventually! 
 */
if(savings > 200){
  savings += 200;
  console.log(`Thank you mom, I now have ${savings}`)
} else {
  savings += 10; 
  console.log("I will reach my goal... eventually!")
}
