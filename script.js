// 'use strict';

// const flight = 'F28109';

// const shravani = {
//   name: 'shravani patil',
//   passport: 1234556,
// };

// const checkIn = function (flightNum, passanger) {
//   flightNum = 'F2334';
//   passanger.name = 'Mr ' + passanger.name;

//   if (passanger.passport === 1234556) {
//     alert('Check In');
//   } else {
//     alert('not check In');
//   }
// };
// checkIn(flight, shravani);
// console.log(flight);
// console.log(shravani);

// const oneWord = function (str) {
//   return str.replace(/ /g, '').toLowerCase();
// };

// const upperFirstWord = function (str) {
//   const [first, ...others] = str.split(' ');
//   return [first.toUpperCase(), ...others].join(' ');
// };

//higher-order function

// const transformer = function (str, fn) {
//   console.log(`Original string:${str}`);
//   console.log(`transformed string:${fn(str)}`);
//   console.log(`transformed by:${fn.name}`);
// };

// transformer('javascript is the best:', upperFirstWord);
// transformer('javascript is the best:', oneWord);

// //JS uses callbacks all the time
// const high5 = function () {
//   console.log('hellooo');
// };

// document.body.addEventListener('click', high5);

// ['shraddha', 'aaishi', 'nikita', 'madhuri'].forEach(high5);

// const greetarr = greeting => name => console.log(`${greeting} ${name}`);

// // const greetcall = greet('hey');
// // greetcall('shravani');
// // greetcall('shraddha');

// greetarr('hello')('shivani');

// const Airline_fight = {
//   airline: 'luftsana',
//   itacode: 5666,
//   booking: [],
//   book(flighnum, name) {
//     console.log(
//       `${name} booked a seat on ${this.airline}flight ${this.itacode} ${flighnum}`
//     );
//     this.booking({
//       flight: `${this.airline}flight ${this.itacode} ${flighnum}`,
//       name,
//     });
//   },
// };

// const airnew = {
//   name: 'shravani',
//   itacode: 'WEe',
//   booking: [],
// };

// Airline_fight.book(234, 'shivani');
// Airline_fight.book(322, 'raj patil');

// const person = {
//   fullName: function (city, country) {
//     return this.firstName + ' ' + this.lastName + ',' + city + ',' + country;
//   },
// };

// const person1 = {
//   firstName: 'John',
//   lastName: 'Doe',
// };

// console.log(person.fullName.call(person1, 'Oslo', 'Norway'));

//challenge 4

// const poll = {
//   question: 'What is your favourite programming language?',
//   options: ['0: JavaScript', '1: Python', '2: Rust', '3:C++'],
//   // This generates [0, 0, 0, 0]. More in the next section!
//   answers: new Array(4).fill(0),
//   registerNewAnswer() {
//     //get answer
//     const answer = Number(
//       prompt(
//         `${this.question}\n ${this.options.join('\n')}\n(Write option number)`
//       )
//     );
//     console.log(answer);
//     //register answer
//     typeof answer === 'number' &&
//       answer < this.answers.length &&
//       this.answers[answer]++;
//     this.displayResults();
//     this.displayResults('string');
//   },

//   displayResults(type = 'array') {
//     if (type === 'array') {
//       console.log(this.answers);
//     } else if (type === 'string') {
//       console.log(`poll results are ${this.answers.join(', ')}`);
//     }
//   },
// };

// // poll.registerNewAnswer();

// document
//   .querySelector('.poll')
//   .addEventListener('click', poll.registerNewAnswer.bind(poll));

//Immediately Invoked Function Expression ( IIFE)--execute only once

// (function () {
//   console.log('this will never run again!!');
// })();

// (() => console.log('this will also  never  again!! '))();

//closures

// const SecureBooking = function () {
//   let passangerCounter = 0;
//   return function () {
//     passangerCounter++;
//     console.log(`${passangerCounter} passangers`);
//   };
// };

// const booker = SecureBooking();
// booker();
// booker();
// booker();

//closure examples
let g;

const f = function () {
  const a = 23;
  g = function () {
    console.log(a * 2);
  };
};

const h = function () {
  const c = 44;
  g = function () {
    console.log(c * 2);
  };
};
f();
g();
h();
g();
