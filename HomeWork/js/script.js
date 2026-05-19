//  -- 1 --
// У вас є масив об’єктів fruts, і в кожному з них є name
// Напишіть код, який перетворює їх в масив імен.

// const fruts = [
//   { id: 0, name: "Apple" },
//   { id: 1, name: "Tomat" },
//   { id: 2, name: "Cherry" },
//   { id: 3, name: "Orange" },
// ];

// let result = fruts.map((item) => item.name)
// console.log(result)


//  -- 2 --
//Виведіть парні числа від 2 до 10, використовуючи цикл for.


// let a = 2;



// for (a ; a <= 10; a += 2) {
//   console.log(a)
// }



// for (let i = 0 ; i <= 10; i++) {
//   if (i % 2 ) continue;
//   console.log(i);
// }

//  -- 3 --
//Замініть цикл "for" на "while"
// for (let i = 0; i < 5; i++) {
//     console.lpg( `цифра ${i}!` );
//   }

// let i = 0;

// while( i < 5){
//     i++;
//     console.log(i)
// }


//  -- 4 --
//Напишіть цикл, який пропонує prompt ввести число більше за 100.
//Якщо відвідувач введе менше число – попросити ввести ще раз, і так далі.
//Цикл повинен запитувати число доти, доки відвідувач не введе число,
// більше за 100, або не скасує ввід/введе порожній рядок.

// let num = +prompt("Введіть число від 100")


// while (num < 100 ) {
//   num = +prompt("Введіть ще раз число більше 100")
// }

// console.log(`Ви ввели: ${num}`)

//  -- 5 --
// Вирахуйте середній вік

// const girls = [
//   { age: 23, name: "Оля" },
//   { age: 29, name: "Аня" },
//   { age: 10, name: "Юля" },
//   { age: 20, name: "Катя" },
// ];


//  -- 5 --
// Вирахуйте середній вік



// const girls = [
//   { age: 23, name: "Оля" },
//   { age: 29, name: "Аня" },
//   { age: 10, name: "Юля" },
//   { age: 20, name: "Катя" },
// ]


// const total = girls.reduce((sum, item) => sum + item.age, 0)

// const average = total / girls.length

// console.log(`${average}`)


// // products.forEach(() => {})
// const warehouse = [
//   { name: "PlayStation 5", price: 500, category: "console" },
//   { name: "Xbox Series X", price: 450, category: "console" },
//   { name: "Nintendo Switch", price: 300, category: "console" },
//   { name: "Gaming Mouse", price: 50, category: "accessory" },
//   { name: "Gaming Keyboard", price: 80, category: "accessory" }
// ];


// let consol = 0;


// warehouse.forEach((allPrice) => {
//     if(allPrice.price >= 400 && allPrice.category === "console"){
//         consol += allPrice.price
//     }
// })

// console.log(consol)