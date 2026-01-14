let age = 25;

if (age >= 18) {
  console.log("you're welcome");
} else {
  console.log("you are NOT welcome");
}

console.log(age >= 18);

// ტერნერი ოპერატორი
age >= 18 ? console.log("you're welcome") : console.log("you are NOT welcome");

let grade = 80;

grade > 90
  ? console.log("A")
  : grade > 80
  ? console.log("B")
  : grade > 70
  ? console.log("C")
  : grade > 60
  ? console.log("D")
  : grade > 50
  ? console.log("E")
  : "F";

let score = 10;

let result = null;
let result2 = null;

// short circuit -  ეძებს არასწორ პირობას და თუ იპოვნის დააბრუნებს
// თუ ორივე სწორი იქნება მაშინ დააბრუნებს მარჯვენა მხარეს არსებულ შედეგს

result = score > 30 && "+";
console.log(result);

// ეძებს სწორ შედეგს და აბრუნებს
// თუ ორივე არასწორია დაგვიბრუნებს მარჯვენა მხარეს არსებული პირობის შედეგს

result2 = score > 30 || "-";
console.log(result2);

let userName = "";

if (userName.length === 0) {
  userName = "test user";
}

userName || (userName = "test user");
console.log(userName);

userName && console.log("your user name is " + userName);

// მასივი          0           1       2       3         4
let group25 = ["დავითი", "მარიამი", "ანი", "მარიკა", "ციალა"];
console.log(group25);

// მასივი შექმნის მეორე გზა
let numbers = new Array(10, 20, 5, 60, 40);
console.log(numbers);

// მასივის სიგრძის გაგება
console.log(group25.length);

// მასივიდან ინდექსის მიხედვით ელემენტის ამოღება
console.log(group25[0], group25[4]);

// მასივის წევრის შეცვლა
group25[0] = "გიგა";
console.log(group25);

// მასივის გასუფთავება
numbers.length = 0;
console.log(numbers);

group25.push("თორნიკე");
console.log(group25);

// ახალი წევრის ჩამატება მასივის დასაწყისშ
group25.unshift("ერეკლე");
console.log(group25);

// მასივის ბოლოდან ელემენტის ამოშლა
group25.pop();

// მასივის დასაწყისში ელემენტის წაშლა
group25.shift();

// არსებობს თუ არა მასივში კონკრეტული სახელი
let groupMember = group25.includes("ზაზა");

// for of ციკლი
for (let name of group25) {
  console.log(name);
}

// for ციკლი
for (let i = 0; i < group25.length; i++) {
  i;
}

// კონსოლში გამოვიტანოთ მხოლოდ ლუწი რიცხვები
let array = [12, 7, 9, 21, 5, 8, 66, 100, 111];

for (let i of array) {
  i % 2 === 0 && console.log(`ლუწი არის ${i}`);
  i % 2 === 1 && console.log(i + " არის კენტი");
}

let numbersArray = [];

for (let i = 1; i <= 100; i++) {
  numbersArray.push(i);
}

for (let i of numbersArray) {
  i % 2 === 0 && console.log(i + " არის ლუწი");
  i % 2 === 1 && console.log(i + " არის კენტი");
}

function multiply(a, b) {
  a * b;
  return;
}

// კონსოლში დავბეჭდოთ ყველა იმ ციფრის ჯამი რომლებიც უნაშთოდ იყოფიან 3-ზე და 5-ზე
// თუ ერთდროულად იყოფა 3-ზე და 5-ზე მაშინ ერთხელ გამოიყენოს

let number = 10;

function solution(num) {
  let sum = 0;
  for (let i = 1; i < num; i++)
    if (i % 3 === 0 || i % 5 === 0) {
      sum = sum + i;
    }

  return sum;
}

console.log(solution(number));
