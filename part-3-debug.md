# Debug 
**Instructions**: For each question, do the following:
- Describe the error: 
  - Where is it? 
  - What type of error is it? 
  - Why did it happen?
- Provide the corrected code in the code block

---
### Q1: ReferenceError

```js
location = "playground";
let location = "home";
```

Explanation: This is a `ReferenceError: Cannot access 'location' before initialization`. This means is we are trying to access a variable before it is created. We can check for typos, and since there are no typos, it must be due to the order of the code. We can fix this code by switching the order. 

Corrected Code: 
```js
let location = "home";
location = "playground";
```
---

### Q2: SyntaxError

```js
const person = "mom";
if(person === "mom")
  console.log("hello mom")
}
```

Explanation: The error states: `SyntaxError: Unexpected token '}'`. This means that the closing curly brace doesn't know why it is there. The way to fix this is by providing an opening curly brace on line 2. 

Corrected Code: 
```js
// Write code here
const person = "mom";
if(person === "mom"){
  console.log("hello mom")
}
```

---

### Q3: TypeError

```js
const sum = "0";

sum -= 20;
```

Explanation: There are actually 2 errors here - both `TypeErrors`. The first one is that on line one we are using the keyword const and we are afterward trying to change the value of sum. We cannot change the value since it is a variable initialized with const. The second error is also a type error, and it is due to trying to perform an arithmetic operation on a string! We can either remove the quotation marks or explicitly change the string sum into a number. 

Corrected Code: 
```js
let sum = "0";
sum = Number(sum)
sum -= 20;

console.log(sum)
```
