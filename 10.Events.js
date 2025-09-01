//mouse events

//on-click

let red = document.getElementById('red')
let green = document.getElementById('green')

//method 2
green.onclick = () => greenBallClick()

function greenBallClick(){
    console.log('You clicked green ball')
}

// --------------------------------------------

//method 3

red.addEventListener('click', redBallClick)

function redBallClick(){
    console.log('You clicked red ball')
}

// --------------------------------------------

//dbl click event

let detail = document.getElementById('vote')

detail.addEventListener('dblclick', dblclickEvent)

function dblclickEvent(){
    alert('you doubly clicked this button!!!')
}

// --------------------------------------------


//mouse over event

let box = document.getElementById('blue-box')

box.addEventListener('mouseover', overEvent)

function overEvent(){
    console.log('Blue Box touched')
}

// --------------------------------------------

//mouse move event

box.addEventListener('mousemove', moveEvent)

function moveEvent(e){
      let x = e.clientX;
      let y = e.clientY;
      console.log('X coordinate:', x)
      console.log('Y coordinate:', y)
}

// --------------------------------------------

//mouse enter event

let pinkBox = document.getElementById('pink-box')

pinkBox.addEventListener('mouseenter', enterEvent)

function enterEvent(){
    console.log('Mouse Entered into pink box')
}

// --------------------------------------------

//mouse leave event

pinkBox.addEventListener('mouseleave', leaveEvent)

function leaveEvent(){
    console.log('Mouse Left from pink box')
}

// --------------------------------------------

// key down event

let bottom = document.getElementById('bottom')

bottom.addEventListener('keydown', keydownEvent)

function keydownEvent(){
    bottom.style.border = '2px solid black'
}

// --------------------------------------------

//key up event

let top_ball = document.getElementById('top')

top_ball.addEventListener('keyup', keyupEvent)

function keyupEvent(e){
    top_ball.style.border = '2px solid green'
}

// --------------------------------------------

//key press event

let right = document.getElementById('right')

right.addEventListener('keypress', keypressEvent)

function keypressEvent(e){
    console.log(e.key,'is pressed')
}

// --------------------------------------------

//focus event

let commonInput = document.getElementById('common-input')

commonInput.addEventListener('focus', focusEvent)

function focusEvent(){
    console.log('Focus here!!!')
}

// --------------------------------------------

//focus in event

commonInput.addEventListener('focusin', focusinEvent)

function focusinEvent(){
    console.log('Focus in event occurred!!!')
}

// --------------------------------------------

//focus out event

let commonButton = document.getElementById('common-button')

commonButton.addEventListener('focusout', focusoutEvent)

function focusoutEvent(){
    console.log('Focus out event occurred!!!')
}

// --------------------------------------------

//input event

commonInput.addEventListener('input', inputEvent)

function inputEvent(e){
    console.log('you just typed', e.target.value)
}

// --------------------------------------------

//reset event

let resetButton = document.getElementById('form')

resetButton.addEventListener('reset',resetEvent)

function resetEvent(){
    console.log('you text has been cleared')
}

// --------------------------------------------

//resize event

window.addEventListener('resize', resizeEvent)

function resizeEvent(){
    alert('Your window had been resized')
}

// --------------------------------------------

//scroll event

let scrollLorem = document.getElementById('lorem')

scrollLorem.addEventListener('scroll', scrollEvent)

function scrollEvent(){
    console.log('you scrolled lorem box')
}