//Array creation

const vegetables = ['cabbage', 'tomato', 'carrot']

console.log(vegetables)

// --------------------------------------------

//Accessing Array Values

console.log(vegetables[0])
console.log(vegetables[1])
console.log(vegetables[2])

// --------------------------------------------

//Adding Elements to array

vegetables[3] = 'potato'
vegetables[4] = 'onion'

console.log(vegetables)

// --------------------------------------------

//Array Methods

const skills = ['Html', 'Css', 'Js']

//Adding Elements to the end
skills.push('React')
console.log(skills)

// --------------------------------------------

//Adding Elements to the start
skills.unshift('Node')
console.log(skills)

// --------------------------------------------

//Removes last element
skills.pop()
console.log(skills)

// --------------------------------------------

//Removes first element
skills.shift()
console.log(skills)

// --------------------------------------------

//To know the length of array
let len = skills.length
console.log(len)