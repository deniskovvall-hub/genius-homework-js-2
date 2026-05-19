// --------------------------//
// --------------------------//
// області видимості
// --------------------------//
// -----------------
// ---------//



// const a = 5;

// if (true) {
//   const b = 10;
//   console.log("Block", b);
// }

// console.log("Global", a);
 
// let a = 10;

// do{
//     console.log("a",a);
//     a++;
// }
// while(a < 21)

// let  a = 10;


// let a = 10;




// while (a < 20) {
    // a++;
    // console.log("a", a);
// }

// while ( a < 30) {
//      a++;
//   console.log("a", a);
// }

// let a = 3; 

// while (a ) {
//     console.log("a", a);
//     a--;

// }


// --------------------------//
// --------------------------//
// Цикли
// --------------------------//
// --------------------------//

// while

// let a = 0;

// while (a < 5) {
//   a++;
//   console.log("a", a);
// }

// let a = 0;

// while (a) console.log(a--);

// do while

// do {
//   console.log(a);
//   a++;
// } while (a < 5);


// let a = 1;

// do {
//     console.log(a); 
//     a++;
// }

// while(a < 10)

// let a = 0;

// for (a ; a < 5 ; a++){
//     console.log(a)
// }



// for (let i = 0; i < 5; i++) {
//     console.lpg( `цифра ${i}!` );
//   }




//for

// let a = 0;

// for (; a < 3; ) {
//   a++;
//   console.log(a);
// }

// break && continue

// let summ = 0;

// while (true) {
//   let value = +prompt("Введіть число");
//   if (!value) break;

//   summ += value;
// }


// let q = 1;

// while (true) {
//     let num = +prompt("Введти цифру");
//     if (!num) break

//     q +=num
    
// }

// console.log("Summ", summ);





// --------------------------//
// --------------------------//
// масиви
// --------------------------//
// --------------------------//


// let arr = ["Apple", "Orange", "Plum"];

// arr[2] = "Lemon";

// arr[3] = "Cherry";





// arr.push("Tomat");

// arr.pop();


// arr.shift();


// arr.unshift("Tomat");

// console.log(arr);

// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

// for (let item of arr) {
//   console.log(item);
// }

// for (let key in arr) {
//   console.log(arr[key]);
// }

// let matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];
// console.log(matrix);

// --------------------------//
// --------------------------//
// методи присвоєння
// --------------------------//
// --------------------------//


// let a =10 ;
// let b = a ;
 
// console.log(a)


// let a = 5;
// let b = a;

// a = 10;

// console.log(a);
// console.log(b);

// let arr = [1, 2, 3];
// let arr2 = arr;

// arr.push(4);

// console.log(arr2);

// --------------------------//
// --------------------------//
// методи масиву
// --------------------------//
// --------------------------//

// let arr = ["a", "b", "c", "d", "f"];

// arr.splice(3,2);

// console.log(arr);

// console.log(arr.slice(0,100));

// let a = [1, 2, 3,];
// let b = [4, 5, 6];
// let c = [7, 8, 9];


// console.log(a + b)/

// console.log(a.concat(b,c));

// console.log(arr.indexOf("c", 1));

// console.log(arr.lastIndexOf("c"));

// console.log(arr.includes("c"));

// const fruts = [
//   { id: 0, name: "Apple" },
//   { id: 1, name: "Tomat" },
//   { id: 2, name: "Cherry" },
//   { id: 3, name: "Orange" },
// ];

//  console.log(fruts.find((item) => item.id === 2));





// console.log(fruts.find((item) => item.id === 1));

// console.log(fruts.filter((item) => item.id < 2));

// map

// let result = fruts.map((item) => item.name.length);
// console.log(result);

// let names = "Оля, Юля, Аня, Петя";

// let arr = names.split(", ");

// let newString = arr.join(", ");

// console.log(newString);

// let value = arr.reduce(
//   function (accumulator, item, index, array) {
//     // ...
//   },
//   [initial]
// );

// let arr = [1, 2, 3, 4, 5];

// let red = arr.reduce((summ, item) => summ + item);

// console.log(red);

// let arr = [23, 45, 30];

// let summ = arr.reduce((sum, item) => sum + item) / arr.length;
// console.log(summ);

