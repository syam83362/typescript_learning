// let User:{
//     readonly id :number,
//     name :string
//     today :(date:Date)=>void
// } ={
//     id:3,
//     name:'syam',
//     today(date) {
//         console.log(date)
//     },
// }

// alias
// here we have to repeat the code for every object and the what if we do need some property for a specific object actually the object is restricting the that way 
// so for that we use type alis
// with type alias we can comfortable to reduce the code we write

type User={
    id:number,
    name:string,
}

let user1 : User= {
    id:1,
    name:"syam"
}
// here the type alias works as class and the properties inside it and the objects are created by the class


// union types

function KltoL(weight :number | string):number{
    // narrowing
    if (typeof weight === 'number'){
        return weight*2.2
    }else{
        return parseInt(weight)*2.2
    }
}

console.log(KltoL(10));
console.log(KltoL('10'))

// here the '|' pipe is responsible for union of accepting the different types
// now the function accepts 2 different types
// and here at narrowing the compiler automatically divides based on the condition
// if we see for the properties of the weight at the if block the value its property is number
// at else it is string
// but at return type it is number so the output has to be number


// intersection of types
// combines 2 types

type Draggable = {
    drag:()=> void
}

type resizable = {
    resize: ()=> void
}

type UI = Draggable & resizable

let textbox : UI = {
    drag: ()=>{},
    resize:()=>{}
}

// the textbox is the type of both draggable and resizable

// literal types
// to limit the value of a number it reduces the code and helps in better code compatibillity

type Quantity = 50 | 100
let quantity : Quantity = 50

type metric = 'cm' | 'inches'
let bheemSize : metric = "inches"

// here the values in the quantity are definetly 50 or 100 none of the any value assign throws an error

// nullable types
function greet(name:string){
    console.log(name.toUpperCase());
}

// greet(null)
// greet(undefined)
greet('syam')

// here for null and undefined are totally valid in javascript but here it is npt possible
    // "strict": true,
// due to this config in tsconfig does not allow it and if we still want to pass the null, in that casess
// use union operator in the function parameters type assisgning

// optional chaining
// this is so help full, in some casess we might get an null or undefined values into our variables in that casess
// we will simply handle things using optionall chaining

// assume a customer array
// customer[]
// and i want to set the first value to something like 10
// customer[0]
// if we print this the value is if null code crashess
// in such casses
// customer?.[0]

type Customer ={
    birthday: Date
}

function getCustomer(id:number | null | undefined){
    return id === 0 ? null : {birthday: new Date()}
}

let customer = getCustomer(1)

console.log(customer?.birthday?.getFullYear())

// in this case also the value of id is 0 the the output will be null later it becomes undefined because it a function
// output
// if the object customer is null then out will be null
// so we have to handle the undefined to