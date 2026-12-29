console.log("Домашнє завдання 17");

/*
 * Завдання 1. Реалізувати counter(n) через замикання.
 * Без аргументу значення збільшується на 1; скінченне число встановлює його.
 */

const counter = (function () {
  let count = 0;
  return function (n) {
    if (typeof n === "number" && Number.isFinite(n)) {
      count = n;
      return count;
    }
    return ++count;
  };
})();
console.log(counter());
console.log(counter());
console.log(counter(100));
console.log(counter());
console.log(counter(0));
console.log(counter());
/*
 * Завдання 2. Реалізувати counterFactory з початковим значенням 0.
 * value() читає стан; value(n) задає скінченне число або повертає false
 * без зміни стану; increment() і decrement() змінюють стан на 1.
 */

const counterFactory = (function () {
  let count = 0;
  return {
    value: function (n) {
      if (arguments.length === 0) {
        return count;
      }
      if (typeof n !== "number" || !Number.isFinite(n)) {
        return false;
      }
      return (count = n);
    },
    increment: function () {
      return ++count;
    },
    decrement: function () {
      return --count;
    },
  };
})();

console.log(counterFactory.value()); // 0
console.log(counterFactory.value(100)); // 100
console.log(counterFactory.value(undefined)); // false
console.log(counterFactory.value()); // 100 (стан не змінився)
counterFactory.decrement();
console.log(counterFactory.value()); // 99
console.log(counterFactory.value("10")); // false
console.log(counterFactory.value(NaN)); // false
console.log(counterFactory.value()); // 99 (стан не змінився)
/*
 * Завдання 3. Реалізувати myPow(a, b, myPrint) рекурсивно.
 * a – скінченне число; b – ціле число; myPrint(a,b,result) – функція.
 * Базовий випадок b === 0 повертає 1. Додатні та від'ємні степені підтримуються.
 * Неправильні типи аргументів і callback викликають TypeError.
 * Нецілий степінь або 0 у від'ємному степені викликає RangeError.
 * myPrint повертає рядок 'a^b=result', який повертається з myPow.
 */

function myPrint(a, b, result) {
  return `${a}^${b}=${result}`;
}

function myPow(a, b, myPrint) {
  if (typeof a !== "number" || !Number.isFinite(a)) {
    throw new TypeError("Аргумент a має бути скінченним числом");
  }

  if (typeof b !== "number" || Number.isNaN(b)) {
    throw new TypeError("Аргумент b має бути числом");
  }

  if (typeof myPrint !== "function") {
    throw new TypeError("Третій аргумент має бути функцією");
  }

  if (!Number.isInteger(b)) {
    throw new RangeError("Степінь b має бути цілим числом");
  }

  if (a === 0 && b < 0) {
    throw new RangeError("Неможливо піднести 0 до від’ємного степеня");
  }

  function calcPow(base, exp) {
    if (exp === 0) {
      return 1;
    }
    if (exp < 0) {
      return 1 / calcPow(base, -exp);
    }
    return base * calcPow(base, exp - 1);
  }

  const result = calcPow(a, b);
  return myPrint(a, b, result);
}

console.log(myPow(2, 0, myPrint));  // '2^0=1'
console.log(myPow(2, 3, myPrint));  // '2^3=8'
console.log(myPow(2, -2, myPrint)); // '2^-2=0.25'

/*
 * Завдання 4. myMax(arr) використовує Math.max.apply для непорожнього
 * масиву скінченних чисел. Порожній або некоректний масив повертає null.
 */

function myMax (arr) {
  if (!Array.isArray(arr) || arr.length === 0 ||  !arr.every(Number.isFinite)) {
    return null
  }
  return Math.max.apply(null, arr)
};

console.log(myMax([12, 23, 100])); // 100
console.log(myMax([])); // null
console.log(myMax(1)); // null
/*
 * Завдання 5. myMul(a, b) множить два числа. Через bind створити myDouble
 * і myTriple, зафіксувавши перший аргумент; їхні тіла не виконують множення.
 */

function myMul(a, b) {
  return a * b;
};

const myDouble = myMul.bind(null, 2);
const myTriple = myMul.bind(null, 3);

console.log(myDouble(3)); // 6  (2 * 3)
console.log(myDouble(4)); // 8  (2 * 4)
console.log(myTriple(3)); // 9  (3 * 3)
console.log(myTriple(4)); // 12 (3 * 4)

/*
 * Додати демонстрації очікуваних результатів і try/catch для RangeError.
 */
console.log(myPow(2, 3, myPrint)); // '2^3=8'

try {
  console.log(myPow(0, -2, myPrint));
} catch (error) {
  console.log(`${error.name}: ${error.message}`); // RangeError: Неможливо піднести 0 до від’ємного степеня
}

console.log(myPow(2, 0, myPrint));  // '2^0=1'
console.log(myPow(2, -2, myPrint)); // '2^-2=0.25'