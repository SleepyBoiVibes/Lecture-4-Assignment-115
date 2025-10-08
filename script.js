

//Exercise 1

let arr1 = [1,2,4,5,10,6,3]

function removeEven(arr1) {
    return arr1.filter(Element => Element % 2 !== 0  )
    
}
let inputarr1 = arr1
let result1 = removeEven(inputarr1);

console.log(result1)

//Exercise 2

let arr = [1,1,2,2,3,3,4]

function removeDups(arr) {
    return[...new Set(arr)];
}

let inputarr = arr
let result = removeDups(inputarr);

console.log(result)

// Exercise 3
function check(arr, element) {
  return arr.includes(element);
}

console.log(check([1, 2, 3, 4, 5], 3));


//Exercise 4
function numObj(arr) {
  return arr.map(code => ({ [String(code)]: String.fromCharCode(code) }));
}

console.log(numObj([118, 117, 120]));