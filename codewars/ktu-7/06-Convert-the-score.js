function scoreboard(string) {
  let strNum = ["nil", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", ];

    let score = string
    .split(" ")
    .filter((item) =>  strNum.includes(item))
    .map((item) =>  strNum.indexOf(item))
  ;

  return score;
}

console.log(scoreboard("new score: two eight"));

/*
function scoreboard(string) {
    let strNum = ["nil", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", ];
    
    string = string.split(" ");
    let score = [];
    
    for (let i of string) 
    if (strNum.includes(i)) score.push(strNum.indexOf(i));
    
    return score;
    }
    console.log(scoreboard("new score: two eight"));
 */