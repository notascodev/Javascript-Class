//callback functions

let callback_tag1 = document.getElementById('callback-p1')
let callback_tag2 = document.getElementById('callback-p2')


let details = (details) =>{

    // console.log(details)
    callback_tag1.innerHTML = 'Student Name:'+ details.name
    callback_tag2.innerHTML = 'Mark:' +details.mark
}

let studDetails = () => {
    let detail = {
        // name: prompt('Enter Student Name:'),
        // mark: prompt('Enter mark:')
    }
    return detail
}

details(studDetails())

// --------------------------------------------


//asynchronous

//Functions running in parallel with other functions are called asynchronous

//set time out

let settimeout_tag = document.getElementById('settimeout')
setTimeout(function(){
    console.log('set time out worked...')
    settimeout_tag.textContent = 'Learning Async Concept'
},5000)

console.log('set time out working......')

setTimeout(() => {
    settimeout_tag.style.fontSize = '1.5rem'
    settimeout_tag.style.color = 'purple'
}, 10000)


//set interval

let setinterval_tag = document.getElementById('setinterval')
setInterval(function(){
    setinterval_tag.textContent = 'Lets Play together'
},3000)


//--------------------------------------------

//promise


// myPromise.state	myPromise.result
// "pending"	undefined
// "fulfilled"	a result value
// "rejected"	an error object


let checkEven = new Promise((resolve, reject) => {
    let number = 64;
    if (number % 2 === 0) 
        resolve("The number is even!");
    else 
        reject("Please specify correct value");
});

let promise_tag = document.getElementById('promise-p')
checkEven.then((test) => promise_tag.innerHTML = `<h1 style='color:blue'>${test}</h1>`).then(mes => console.log('second:',mes)).then(m => console.log('third:',m)).catch((error) => promise_tag.innerHTML = `<h1 style='color:red'>${error}</h1>`); 


let f = 'apple'
let fruit = `I like ${f}`
console.log(fruit)

//--------------------------------------------

//async await

// handling asynchronous operations using promises

async function fetchData() {
   try{
     const response = await fetch("https://dog-facts-api.herokuapp.com/api/v1/resources/dogs/all");
  const data = await response.json()
  console.log(data);
   }catch(err){
    console.log(err)
   }
}

fetchData();


//show in DOM

// https://github.com/public-apis/public-apis?tab=readme-ov-file#animals

// https://mocki.io/v1/d4867d8b-b5d5-4a48-a4ab-79131b5809b8


let fetchCatData = async() => {
  const response = await fetch("https://api.thecatapi.com/v1/images/search?limit=10");
  const data = await response.json();
  console.log(data);

const async_await = document.getElementById('async-await')
for(let i = 0; i <= data.length; i++){
    let create_img = document.createElement('img')
    let src_attr = document.createAttribute('src')
    src_attr.value = `${data[i].url}`
    create_img.setAttributeNode(src_attr)
    async_await.append(create_img)
}
}

fetchCatData();

