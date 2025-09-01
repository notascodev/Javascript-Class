//traditional function
function learn(){
    console.log('Learning Javascript')
}

// ---------------------------------------

//Parameter function
function add(a,b){
    const total = a+b
    console.log(total)
}

// ------------------------------------------

//function Invocation
learn()
add(4,5)


// --------------------------------------------

//function expression, anonymous function
let wish = function(name){
    console.log('Wish you a happiest birthday',name)
}

wish('Harish')

// --------------------------------------------

//arrow function

const vowels = (vowel) => {
        const a = prompt('Enter the fruits starts with '+vowel)
        console.log(a)
}

let vowel_data = prompt('Enter a vowel')
vowels(vowel_data)


