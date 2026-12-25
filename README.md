# Замикання, рекурсія та робота з функціями у JavaScript

## Мета проєкту
Практичне опанування замикань (IIFE) для інкапсуляції стану, рекурсивних обчислень, обробки винятків (`TypeError`, `RangeError`), пошуку максимального значення через `Function.prototype.apply` та часткового застосування функцій за допомогою `Function.prototype.bind`.

## Технології
* **JavaScript (ES6+)**
* **Node.js** — середовище виконання коду

## Запуск проєкту
Для виконання скрипту та перегляду демонстрації в консолі виконайте команду в терміналі з кореневої директорії проєкту:

```bash
node main.js
```

## Очікувані результати виконання

### 1. Лічильник `counter(n)`
Збільшує внутрішній стан на 1 без аргументів або встановлює передане скінченне число.
```text
counter()      -> 1
counter()      -> 2
counter(100)   -> 100
counter()      -> 101
counter(0)     -> 0
counter()      -> 1
```

### 2. Фабрика лічильника `counterFactory`
Керує приватним станом за допомогою методів `value()`, `increment()` та `decrement()`, відхиляючи нескінченні числа.
```text
counterFactory.value()       -> 0
counterFactory.value(100)    -> 100
counterFactory.decrement()   -> 99
counterFactory.value()       -> 99
counterFactory.value("10")   -> false
counterFactory.value(NaN)    -> false
counterFactory.value()       -> 99 (стан не змінився)
```

### 3. Рекурсивне піднесення до степеня `myPow(a, b, myPrint)`
Підтримує додатні, від'ємні та нульовий степені, форматує результат через callback і генерує помилки для некоректних вхідних даних (перехоплюються через `try...catch`).
```text
myPow(2, 3, myPrint)   -> '2^3=8'
myPow(2, 0, myPrint)   -> '2^0=1'
myPow(2, -2, myPrint)  -> '2^-2=0.25'
myPow(0, -2, myPrint)  -> RangeError: Неможливо піднести 0 до від’ємного степеня
```

### 4. Пошук максимуму `myMax(arr)`
Використовує `Math.max.apply` для непорожнього масиву скінченних чисел або повертає `null`.
```text
myMax([12, 23, 100])   -> 100
myMax([])              -> null
myMax(1)            -> null
```

### 5. Часткове застосування `myMul`, `myDouble` та `myTriple`
Функції подвоєння та потроєння створені через `.bind()` на основі `myMul`.
```text
myDouble(3)  -> 6
myDouble(4)  -> 8
myTriple(3)  -> 9
myTriple(4)  -> 12
```