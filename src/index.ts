// fundamentals of typescript

// any type

let level;

function render(document :any){
    return document
}
console.log(level)

// here we are implicitly telling that the document is any type and it is because we will later assign the value to it 
// and also the type of level also any if we do not assign it to a value if we assign it to any the typescript automatically assign the value 

// now arrays

let numbers:number[] = [1,2,3]

numbers[3] = 10;

// here the we are explicitly telling the array is a number type 

// now tuples 

let jing_jing:[number,string] = [10,'jingjigang']

// here the tuple 

// now enum - the enum is helpful for the creating the constants 
// if we create a enum with const datatype it reduces the code of javascript

const enum Size {Small = 1, medium = 2, large = 3}
let mySize:Size = Size.medium
console.log(mySize)

// noUnsedlocals - throws an error if a variable is declared but not used
function add(a:number,b:number):number{
    return a
}

// noUnsedParameter - if we place an underscore then typescript understands that this was intentionally unsed.
function print(_s:string){
    return console.log('hello')
}

// noImplicitReturns - this throws an error if a proper return statement is not present
function something(){
    if (2==2){
        return console.log("game over");
    }
}

// exactOptionalPropertyTypes - this property helps as if we create any variable if we can set it to optional
// type user = {
//     name? : string
// }

// const u:user = {name:undefined}

