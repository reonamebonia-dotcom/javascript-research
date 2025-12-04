let message = "Hello JavaScript";
console.log(message);

let age = 17;
console.log(age);

let isStudent = true;
console.log(isStudent);

let username = "Nika";
console.log(username);

let score = 55;
console.log(score);

let height = 1.75;
console.log(height);

let active = false;
console.log(active);

let a = 10;
let b = 20;
let c = a + b;
console.log(c);

let d = a * b;
console.log(d);

let e = b - a;
console.log(e);

let f = b / a;
console.log(f);

let firstName = "Ana";
let lastName = "Beridze";
let fullName = firstName + " " + lastName;
console.log(fullName);

const PI = 3.14;
console.log(PI);

let numberStr = "25";
let numberConverted = Number(numberStr);
console.log(numberConverted);

let text = "5" + 3;
console.log(text);

let minusTest = "10" - 3;
console.log(minusTest);

let multi = "6" * "2";
console.log(multi);

let div = "20" / "4";
console.log(div);

let emptyToBool = Boolean("");
console.log(emptyToBool);

let zeroToBool = Boolean("0");
console.log(zeroToBool);

let arr = [1, 2, 3, 4];
console.log(arr);

let arrItem = arr[2];
console.log(arrItem);

arr.push(5);
console.log(arr);

arr.pop();
console.log(arr);

let person = {
    name: "Gio",
    age: 18
};
console.log(person);

person.age = 19;
console.log(person);

let x = 5;
if (x > 3) {
    console.log("x is greater than 3");
}

if (x < 3) {
    console.log("x is less than 3");
} else {
    console.log("x is NOT less than 3");
}

let y = 7;
if (y === 7) {
    console.log("y equals 7");
}

for (let i = 0; i < 5; i++) {
    console.log("Loop i:", i);
}

let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum += i;
}
console.log(sum);

let k = 0;
while (k < 3) {
    console.log("while:", k);
    k++;
}

function greet() {
    console.log("Hello from function");
}
greet();

function add(n1, n2) {
    return n1 + n2;
}
console.log(add(10, 20));

function multiply(n1, n2) {
    return n1 * n2;
}
console.log(multiply(3, 4));

function toNumber(x) {
    let result = Number(x);
    if (Number.isNaN(result)) {
        return null;
    }
    return result;
}
console.log(toNumber("123"));
console.log(toNumber("abc"));

let products = [
    { name: "Notebook", price: 12 },
    { name: "Pen", price: 2 },
    { name: "Pencil", price: 1 }
];

let totalPrice = 0;
for (let i = 0; i < products.length; i++) {
    totalPrice += products[i].price;
}
console.log(totalPrice);

function filterByPrice(items, limit) {
    let result = [];
    for (let i = 0; i < items.length; i++) {
        if (items[i].price <= limit) {
            result.push(items[i]);
        }
    }
    return result;
}
console.log(filterByPrice(products, 5));

let numbers = [10, 20, 30, 40, 50];
let doubled = [];
for (let i = 0; i < numbers.length; i++) {
    doubled.push(numbers[i] * 2);
}
console.log(doubled);

let group = ["Ana", "Nika", "Luka"];
for (let i = 0; i < group.length; i++) {
    console.log(group[i]);
}

let counter = 1;
while (counter <= 5) {
    console.log("count:", counter);
    counter++;
}

function square(num) {
    return num * num;
}
console.log(square(6));

let n = 5;
let factorial = 1;
for (let i = 1; i <= n; i++) {
    factorial *= i;
}
console.log(factorial);

let randomNum = Math.random();
console.log(randomNum);

let maxNum = Math.max(10, 50, 30);
console.log(maxNum);

let minNum = Math.min(10, 50, 30);
console.log(minNum);

let rounded = Math.round(4.6);
console.log(rounded);

let floorExample = Math.floor(4.9);
console.log(floorExample);

let ceilExample = Math.ceil(4.1);
console.log(ceilExample);

let str = "JavaScript";
console.log(str.length);

console.log(str.toUpperCase());
console.log(str.toLowerCase());

let sliced = str.slice(4);
console.log(sliced);

let chars = ["a", "b", "c", "d"];
console.log(chars.join("-"));

function isEven(num) {
    return num % 2 === 0;
}
console.log(isEven(6));
console.log(isEven(7));
