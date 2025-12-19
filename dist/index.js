"use strict";
// fundamentals of typescript
Object.defineProperty(exports, "__esModule", { value: true });
// any type
let level;
function render(document) {
    return document;
}
console.log(level);
// here we are implicitly telling that the document is any type and it is because we will later assign the value to it 
// and also the type of level also any if we do not assign it to a value if we assign it to any the typescript automatically assign the value 
// now arrays
let numbers = [1, 2, 3];
numbers[3] = 10;
// here the we are explicitly telling the array is a number type 
// now tuples 
let jing_jing = [10, 'jingjigang'];
// here the tuple 
// now enum - the enum is helpful for the creating the constants 
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["medium"] = 2] = "medium";
    Size[Size["large"] = 3] = "large";
})(Size || (Size = {}));
let mySize = Size.medium;
console.log(mySize);
//# sourceMappingURL=index.js.map