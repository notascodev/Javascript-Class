//if 
const color = 'red'

if(color == 'red'){
    console.log('You choose red color')
}

//if-else 

const flag = prompt('Enter your flag: (red/green)')

if(flag == 'green'){
    console.log('You win the match')
}else{
    console.log('You lose the match')
}


//if-else if

const mark = 48

if(mark >= 90 && mark <=100){
    console.log('Excellent')
}else if(mark >=80 && mark <90){
    console.log('Very good')
}else if(mark >= 60 && mark <80){
    console.log('Good')
}else if(mark >=40 && mark <60){
    console.log('Average')
}else if(mark > 0 && mark <=40){
    console.log('Try to get more marks')
}else{
    console.error('Error in getting input!')
}