/*Tasks 
Task 1: Initialize the Array 
1. Create an array with a size of seven. 
2. Fill all slots with the string "Hello"using .fill 
3. Log your array and confirm it has seven elements, all set to"Hello".*/

//create a array
let emptyArray1=Array(7);
let filledArray1=emptyArray1.fill("Hello");
console.log("No of elements:", filledArray1.length);
console.log(" Filled array:", filledArray1);

/*Task 2: Update the Array 
1. Now, fill only part of the array with a different string or number using 
.fill. For example, you might fill it with “Hi” or 2 or 5.  You will need to 
decide how many slots in the array to change. 
2. Log your new changes.*/
let filledArray2 = emptyArray1.fill("Welcome", 1, 5); 
console.log("Filled array2:", filledArray2);

/*Task 3: Populate the Array with a for Loop 
1. Create a new array with a size of five. 
2. Using a for Loop, assign each slot a numeric value that is index * 10 
3. Log your results to confirm the array contains the correct values: 0, 10, 20, 
30, 40.*/
let newArray= Array(5);
for (let i = 0; i < newArray.length; i++) {
    
newArray[i] = i * 10;
}
console.log("NewArray using for-loop:", newArray);

