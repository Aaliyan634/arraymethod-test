// Section 1: Multiple Choice Questions (10 Marks)

// 1. What does map() return?
//Ans New array

// 2. What is filter() used for?
//Ans selecting element based on condition 

// 3. What does forEach() return?
// Ans Nothing

// 4. Which method returns the first matching element?
// Ans map

//5. Which method returns the index of the first match?
//Ans first index

// Section 2: Output Based Questions (20 Marks)

// 1. let arr = [1,2,3,4];
// let result = arr.map(x => x * 2);
// console.log(result);
//Ans [2,4,6,8]

// 2.let arr = [5,10,15];
// let result = arr.filter(x => x > 10);
// console.log(result);
//Ans 15

// 3. let arr = [1,2,3];
// let sum = arr.reduce((acc,val)=>acc+val,0);
// console.log(sum);
//Ans error

// 1. Square all numbers
// let num1 = [1, 2, 3, 4, 5];
// let res1 = num1.map(x => x * x); 

// // 2. Get even numbers
// let num2 = [1, 2, 3, 4, 5, 6];
// let res2 = num2.filter(x => x % 2 === 0); 

// // 3. Calculate sum using reduce
// let num3 = [1, 2, 3, 4];
// let res3 = num3.reduce((acc, val) => acc + val, 0);

// // 4. First number greater than 3
// let num4 = [1, 2, 3, 4, 5]
// let res4 = num4.find(x => x > 3)
// console.log(res4)
// // 5. Index of number 
// let num5 = [1, 2, 3, 4, 5]
// let res5 = num5.findIndex(x => x === 4)
// console.log(res5)

// // 6. Merge arrays
// let a = [1, 2]; let b = [3, 4];
// let combine = a.concat(b)

// // 7. Join with spac
// let words = ['Hello', 'World']
// let sentence = words.join(' ')
// // 8. Sort ascending
// let unsorted = [5, 2, 8, 1];
// unsorted.sort((a, b) => a - b)

// // 9. Reverse
// let revArr = [1, 2, 3]
// revArr.reverse()

// // Section 4: Real-Life Problem (30 Marks)
// // Given:
// let students = [
// {name:'Ali',marks:80},
// {name:'Sara',marks:45},
// {name:'Ahmed',marks:70}
// ];
// // 1. Get passing students using filter().
// let passingStudent = students.filter(
)
// )

// // 2. Extract only names using map()
// let namesOnly = students.map(s => s.name);
// console.log(namesOnly);

// // 3. Calculate total marks using reduce()
// let totalMarks = students.reduce((acc, current) => {
//     return acc + current.marks
// }, 0)
// console.log(totalMarks); 
