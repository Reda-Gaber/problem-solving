function group(arr) {

    let newarr = arr.map((ele) => {
        return arr.filter((item) => {
            return ele === item ? item : "";
        })
    })

    let final = Array.from(
        new Set(newarr.map(item => JSON.stringify(item)))
      ).map(item => JSON.parse(item));

    return final;
}


// console.log(group([3, 2, 6, 2, 1, 3])) // [[3, 3], [2, 2], [6], [1]]
// console.log(group([11,18,17,20,10,20,11,11,15,14])) // [[3, 3], [2, 2], [6], [1]]

let arya = [3, 2, 6, 2];

let map = new Map();
  
  for (let i = 0; i < arya.length;i++) {
    if (!map.has(arya[i])) {
      map.set(arya[i], []);
    }
    map.get(arya[i]).push(arya[i]);
  }

 console.log (Array.from(map.values()));