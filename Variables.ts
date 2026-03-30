// var vs let vs const

/* var = we should avoid using var as it has function scope and can lead to unexpected behavior. Instead, we should use let and const which have block scope and provide better control over variable declarations.
let = we can use let when we need to reassign a variable. It allows us to declare a variable that can be updated later in the code.
const = we should use const when we want to declare a variable that should not be reassigned after its initial value is set. This helps to prevent accidental changes to the variable and makes our code more predictable and easier to debug.
 */

var age = 30;
console.log(age);

//1 Scope - Accessible area(Function scope(var), block scope(let, const))

// EXAMPLE OF VAR (funcitonal scope) 
function varScope()
{
    if(true)
    {
        var name = "Hello world";
       // console.log(name);
    }  
    console.log(name); // This will work because var has function scope
}
varScope();
// console.log(name); // This will throw an error because name is not defined outside the function

// EXAMPLE OF LET and const (block scope)
function blockScope()
{
    if(true)
    {
        let age = 25;
        const PI = 3.14;
        console.log(age);
        console.log(PI);
    }
    // console.log(age); // This will throw an error because age is not defined outside the block
    // console.log(PI); // This will throw an error because PI is not defined outside the block
}
blockScope();

//example 3
function scopediff()
{
    if(true)    {
        var x = 10; 
        let y = 20;
        const z = 30;
        console.log(x);
        console.log(y);
        console.log(z);
    }
    console.log(x); // This will work because x is declared with var and has function scope
    // console.log(y); // This will throw an error because y is declared with let and has block scope
    // console.log(z); // This will throw an error because z is declared with const and has block scope
}       
scopediff();

//2 Declaration/ value assignment

// Example : var can be declare without value assignment, but let and const must be initialized at the time of declaration.
var a; // declaration   
console.log(a); // This will print undefined

var b = 10; // initialization
console.log(b); // This will print 10

let c; // declaration
// console.log(c); // This will throw an error because let must be initialized at the time of declaration
let d = 20; // initialization
console.log(d); // This will print 20

//const e; // This will throw an error because const must be initialized at the time of declaration
const f = 30; // initialization
console.log(f); // This will print 30 

//hosting - var variables are hoisted to the top of their scope and can be accessed before they are declared, while let and const variables are not hoisted and cannot be accessed before they are declared.

/* console.log(g);
var g = 40; // This will print undefined because g is hoisted but not initialized
console.log(g); // This will print 40 because g is now initialized
 */

/* // console.log(h); // not initialized yet, but it is hoisted to the top of the block scope, so it will throw an error because h is not defined
let h = 50; // This will print 50 because h is now initialized  
console.log(h); */

/* // console.log(i); // This will throw an error because i is not hoisted
const i = 60; // This will print 60
console.log(i); */
