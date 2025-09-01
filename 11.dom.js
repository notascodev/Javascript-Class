//documents

//active
let activeElement = document.getElementById('active-element')
let body = document.getElementById('body-tag')

// --------------------------------------------

//add event listener
body.addEventListener('click', active)
function active(){
    let tag = document.activeElement.tagName
    activeElement.innerHTML = 'Result: '+tag+' tag'
}

// --------------------------------------------

//create element 

const p_tag = document.createElement('p')

p_tag.innerHTML = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis, dolores expedita? Facilis atque sit perferendis! Numquam doloremque eius dolorum accusantium.'

console.log(p_tag)

// --------------------------------------------

//append child

let appendElement = document.getElementById('appendElement')

appendElement.appendChild(p_tag)

// --------------------------------------------

//create attribute

let ul_tag = document.createElement('ul')

appendElement.appendChild(ul_tag)

for(i=0; i<4;i++){
    let li_tag = document.createElement('li')
    // li_tag.textContent = prompt('Enter grocery item')
    ul_tag.appendChild(li_tag)
}

const ul_attr = document.createAttribute('style')
ul_attr.value = 'color:red;list-style-type:none;font-size:1.5rem'

const ulTag = document.getElementsByTagName('ul')[0]
ulTag.setAttributeNode(ul_attr)

console.log(ulTag)

// --------------------------------------------

//get element by class name

const spanTagClassName = document.getElementsByClassName('span-tag')

const  createSpanAttr = document.createAttribute('style')
createSpanAttr.value = 'background:green;color:white;padding:5px'
spanTagClassName[0].setAttributeNode(createSpanAttr)


// --------------------------------------------

//get element by tag name

const spanTagName = document.getElementsByTagName('span')

const createSpanTagAttr = document.createAttribute('class')
createSpanTagAttr.value = 'addSpanStyle'

// let value1 = prompt('Enter the index of para')
spanTagClassName[0].setAttributeNode(createSpanTagAttr)

// --------------------------------------------

//query selector

const figure_con = document.querySelector('figure')

figure_con.style.border ='2px solid black'
figure_con.style.borderRadius ='20px'
figure_con.style.padding ='20px'


// --------------------------------------------

//query selector all

const figure_img = document.querySelectorAll('figure')

for(let i = 0; i < figure_img.length; i++){
    figure_img[i].style.boxShadow = '0 0 10px 3px #D3D3D3	'
}
// -------------------------------------------------------

//methods


//children

const child_collection = document.body.children
let children_method = document.getElementById('children-m')
let text = ''

for(let i = 0; i < child_collection.length; i++){
    text += child_collection[i].tagName + ','
}

children_method.innerText = text

// console.log(child_collection)

// --------------------------------------------

//child nodes

const methods = document.querySelector('.methods')
const childNode_m = document.getElementById('childNode-m')

let child_nodes = methods.childNodes
let childNode_Text = ''

for(let i =0; i < child_nodes.length; i++){
    childNode_Text += child_nodes[i].nodeName + ','
}

childNode_m.innerText = childNode_Text

// console.log(child_nodes)

// --------------------------------------------

//before

let p_new1 = document.createElement('p')
p_new1.innerText = 'before method'

childNode_m.before(p_new1)

// --------------------------------------------

//after

let p_new2 = document.createElement('p')
p_new2.innerText = 'after method'

childNode_m.after(p_new2)

// --------------------------------------------

//classList

const add_button = document.querySelector('#classList-m #as') 
const rem_button = document.querySelector('#classList-m #rs') 
add_button.addEventListener('click', addStyle)
rem_button.addEventListener('click', remStyle)


function addStyle(){
    const classList_method =document.getElementById('classList-m').classList
    classList_method.add('addStyle')
}

function remStyle(){
    const classList_method =document.getElementById('classList-m').classList
    classList_method.remove('addStyle')
}

// --------------------------------------------

//class name

let classname_method = document.getElementById('className-m').className
let spanClass = document.getElementById('spanClass')

spanClass.innerHTML = classname_method

// --------------------------------------------

//contains

console.log(methods)

let res = methods.contains(spanClass)
const contain_method = document.getElementById('contains-m')

contain_method.innerHTML = res

// --------------------------------------------

//first and last Element child 

let child_method = document.getElementById('child-method')
let first_child = document.getElementById('first-child')
let last_child = document.getElementById('last-child')

first_child.innerHTML = 'First Element Child:'+ child_method.firstElementChild.text
last_child.innerHTML = 'Last Element Child:'+ child_method.lastElementChild.text

// --------------------------------------------

//focus - blur

let input_focus_blur = document.getElementById('focus-blur-inp')
let focus_blur_text = document.getElementById('focus-blur-text')
let button_focus = document.getElementById('get-focus')
let button_blur = document.getElementById('get-blur')

let getFocus = () => {
    input_focus_blur.focus()
}

let getBlur = () => {
    input_focus_blur.blur()
}

// button_focus.addEventListener('click', getFocus)
// button_blur.addEventListener('click', getBlur)

// --------------------------------------------

//get attribute

// let get_attribute = document.getElementById('get-attribute')
// let attribute_text = focus_blur_text.getAttribute('id')

// get_attribute.innerHTML = attribute_text

// --------------------------------------------

//innerHTML , innerText, textContent

let inner = document.getElementById('inner-content')

inner.addEventListener('click', changeText)

function changeText(){
    inner.innerHTML = '<h1>Learning text content element</h1>'
}

// --------------------------------------------

//HTML Collection

// An HTMLCollection may look like an array, but it is not.

// An HTMLCollection is a collection of document elements.

// HTMLCollection items can be accessed by their name, id, or index number.

//live collection


// --------------------------------------------

//Node List

// A NodeList is a collection of document nodes (element nodes, attribute nodes, and text nodes).

// NodeList items can only be accessed by their index number.

//static collection