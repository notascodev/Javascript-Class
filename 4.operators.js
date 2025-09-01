//arithmetic operators

let a = prompt('Enter value for a')
let b = prompt('Enter value for b')

console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)

// --------------------------------------------

//assignment operators

let n = 100

n+=2    //n = n+2
console.log(n)
n-=2
console.log(n)
n*=2
console.log(n)
n/=2
console.log(n)

// --------------------------------------------

//comparison operator

let x = 50
let y = '50'

console.log(x == y)
console.log(x != y)
console.log(x === y)

// --------------------------------------------

//logical operator

const apple = 70
const pineapple = 40

console.log(apple && pineapple)
console.log(apple || pineapple)


// --------------------------------------------

//ternary operator

const age = 855

let result = (age >=18) ? 'Eligible to vote' : 'Not Eligible to vote'
console.log(result)