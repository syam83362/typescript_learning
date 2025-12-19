let User:{
    readonly id :number,
    name :string
    today :(date:Date)=>void
} ={
    id:3,
    name:'syam',
    today(date) {
        console.log(date)
    },
}

User.id = 10;

// now we learn about the objects
// as above syntax the properties we are going to create for an object they need to be type annotated first
// the readonly parameter is helpful for to setup the id to read only, if we want to change it later on, it throws an error