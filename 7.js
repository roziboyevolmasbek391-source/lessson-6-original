let input = prompt("N sonini kiriting:");
let N = parseInt(input);

let result = "";
for (let i = 1; i * i <= N; i++) {
    result += (i * i) + " ";
}

alert("Kvadrat sonlar: " + result);
