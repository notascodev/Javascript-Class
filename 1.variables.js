/*
1.Not Block Scope
2.re declare from anywhere
*/
{
    var a = 'I am using var keyword'
    // console.log(a)
}
// console.log(a)
 
{
    var a = 'I am using var keyword'
    // console.log(a)
    var a = 'I am var inside scope'  
    // console.log(a)
}
a = 'I am var outside scope'
// console.log(a)



// -----------------------------------------


/*
1.Block Scope
2. Cannot re declare in same scope
3. Update in 
*/

{
    let b = 'I am let keyword inside block scope'
    // console.log(b)
}
// console.log(b)


let b = 'I am let but outside block scope'     // redeclare possible(different scope)
{
    let b = 'I am let keyword inside block scope'
    b = 'I am let keyword inside scope'      // update possible
    // let b = "I am let keyword"      // redeclare not possible(same scope)
    // console.log(b)
}
// console.log(b)




// -----------------------------------------


/*
1.Block Scope
2. Cannot re declare and re assign
*/

{
    const c = 'I am using const keyword'
    console.log(c)
}
// console.log(c)


const c = 'I am using const outside scope'
{
    const c = 'I am using const inside scope'
    // c = 'I am using const inside scope'
    console.log(c)
}
console.log(c)