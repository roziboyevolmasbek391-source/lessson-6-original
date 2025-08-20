let input = prompt(" N sonini kiriting");
let N = parseInt(input);


let sum = 0;
for (let i = 1; i <= N; i++){
    if (i % 3 === 0 || i % 5 === 0){
        sum += i;
    }
}

alert(" Yigindi: " + sum)