//object literal creation

const product = {
    pname:'T-shirt',
    type:'Plain',
    color:'black',
    size:['s', 'm'],
    price:450
}

console.log(product)

// --------------------------------------------

//Accessing object properties

console.log('Product Name:', product.pname)
console.log('Product Price:', product.price)
console.log('Product Color:', product.color)

// --------------------------------------------

//object destructuring

const {pname,price} = product

console.log(pname)
console.log(price)

console.log(this)
// --------------------------------------------

//object methods

const food = {
    name:'Dosa',
    varieties : ['Plain', 'Rava', 'Masala'],
    price : [45,55,70],
    order: function(){
        let variety = prompt('Enter the variety')
        let quantity = Number(prompt('Enter the quantity'))
        if(variety == this.varieties[0]){
            console.log('you ordered ',quantity,'',variety,' dosa')
            console.log('Bill:',quantity*this.price[0])
        }else if(variety == this.varieties[1]){
            console.log('you ordered ',quantity,'',variety,' dosa')
            console.log('Bill:',quantity*this.price[1])
        }else{
            console.log('you ordered ',quantity,'',variety,' dosa')
            console.log('Bill:',quantity*this.price[2])
        }
    }
}

food.order()


// --------------------------------------------

//Adding property to object

const course = {
    name:'Front End Development'
}

course.duration = '3 months'
course['institute'] = 'Notasco Technologies'
course['skills'] = ['HTML','CSS', 'JS', 'REACT']

console.log(course)


// --------------------------------------------

//Adding methods to object

course.registerCourse = () => {
    let stud_name = prompt('Your name')
    console.log(stud_name,'has registered for Front End Development')
}

console.log(course)

course.registerCourse()






