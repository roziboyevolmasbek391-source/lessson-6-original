let input = prompt("N ni kiriting:");
let N = parseInt(input);

let result = "";
for (let i = 1; i <= N; i++) {      
    for (let j = 1; j <= i; j++) {    
        result += "*";
    }
    result += "\n"; 
}

alert(result);
