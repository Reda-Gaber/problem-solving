// Given 2 strings, a and b, return a string of the form short+long+short, with the shorter string on the outside and the longer string on the inside. The strings will not be the same length, but they may be empty ( zero length ).

// Hint for R users:

// The length of string is not always the same as the number of characters
// For example: (Input1, Input2) --> output

// ("1", "22") --> "1221"
// ("22", "1") --> "1221"

function solution(a, b){
    let [x, y] = [String(a), String(b)]

    console.log("E" < "False")
  
    let short = x.length < y.length ? x : y
    let long = x.length > y.length ? x : y

    return short + long + short;
}

console.log(solution("2", "3"))
console.log("-------")
console.log(solution('Soon', 'Me'))
console.log("-------")
console.log(solution('13', '200'))
console.log("-------")
console.log(solution('U', 'False'))
