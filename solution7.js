// Q1 Find the number of digits

let N =parseInt(prompt("Enter the Number"));
function Find_Digits(N) {
    let count = 0;

    while (N > 0) {
        count++;
        N = Math.floor(N / 10);
    }

    return count;
}

console.log("Number of digits:", Find_Digits(N));

// Q2 Find the Fives.

function Find_Five(N) {
    let count = 0;

    while (N > 0) {
        let digit = N % 10;

        if (digit === 5) {
            count++;
        }

        N = Math.floor(N / 10);
    }

    return count;
}
console.log(Find_Five(15525));

// Q3 Find Sum 

function findSum(N) {
    let sum = 0;

    for (let i = 12; i <= N; i += 2) {
        sum += i;
    }

    return sum;
}

console.log(findSum(20));

// Q4 Find the sum of the digits of a given number

function Number_Sum(N) {
    let sum = 0;

    while (N > 0) {
        let digit = N % 10;
        sum += digit;
        N = Math.floor(N / 10);
    }

    return sum;
}
console.log(Number_Sum(1234));

// Q5 Print the Odds

function Print_Odd(N) {
    console.log(2);

    for (let i = 3; i <= N; i += 2) {
        console.log(i);
    }
}
Print_Odd(10);

// Q6 Print the Pattern

function Print_pattern(N) {
    for (let i = 1; i <= N; i++) {
        let pattern = "";

        for (let j = 1; j <= i; j++) {
            pattern += "*";
        }

        console.log(pattern);
    }
}
Print_pattern(5);

// Q7 Check whether a Number is a prime or not

let N = Number(prompt("Enter a number"));

function Prime_Check(N) {
    if (N <= 1) {
        return "NO";
    }

    for (let i = 2; i <= Math.sqrt(N); i++) {
        if (N % i === 0) {
            return "NO";
        }
    }

    return "YES";
}

console.log(Prime_Check(N));

// Q8 Print Numbers 

function printNumbers(N) {
    for (let i = 11; i <= N; i++) {
        console.log(i);
    }
}
printNumbers(15);

// Q9 Print the Table 

function Print_Table(N) {
    for (let i = 1; i <= 10; i++) {
        console.log(N * i);
    }
}
Print_Table(5);