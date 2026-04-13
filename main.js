let numbers = [10, 25, 4, 33, 12];
console.log("Исходный массив:", numbers);

numbers.push(50);
console.log("После push:", numbers);

numbers.shift();
console.log("После shift:", numbers);

const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Только чётные:", evenNumbers);

const multiplied = numbers.map(num => num * 5);
console.log("Умноженные на 5:", multiplied);

const average = numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
console.log("Среднее арифметическое:", average);

numbers.sort((a, b) => a - b);
console.log("Отсортированный массив:", numbers);

const celebrities = [
    { name: "Michael Jackson", age: 50, role: "singer" },
    { name: "Brad Pitt", age: 60, role: "actor" },
    { name: "Billie Eilish", age: 22, role: "singer" },
    { name: "Tom Cruise", age: 61, role: "actor" },
    { name: "Zendaya", age: 27, role: "actress" },
    { name: "Elon Musk", age: 52, role: "entrepreneur" },
    { name: "Lionel Messi", age: 36, role: "footballer" },
    { name: "Millie Bobby Brown", age: 20, role: "actress" },
    { name: "Justin Bieber", age: 30, role: "singer" },
    { name: "Greta Thunberg", age: 21, role: "activist" }
];

const namesOnly = celebrities.map(person => person.name);
console.log("Имена:", namesOnly);

const descriptions = celebrities.map(person => `${person.name} is a ${person.role} `);
console.log("Описания:", descriptions);

const ageStats = celebrities.reduce((acc, person) => {
    if (person.age > acc.max.age) acc.max = person;
    if (person.age < acc.min.age) acc.min = person;
    return acc;
}, { max: celebrities[0], min: celebrities[0] });

const ageDiff = ageStats.max.age - ageStats.min.age;
console.log(`Самый старший: ${ageStats.max.name}, Самый младший: ${ageStats.min.name}`);
console.log(`Разница в возрасте: ${ageDiff} лет`);

const hasMinors = celebrities.some(person => person.age < 18);
console.log("Есть ли несовершеннолетние?", hasMinors ? "Да" : "Нет");

const olderThan20 = celebrities.filter(person => person.age > 20);
console.log("Старше 20 лет:", olderThan20);