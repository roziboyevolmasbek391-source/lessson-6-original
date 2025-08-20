let input = prompt("N sonini kiriting:");
let N = parseInt(input);

let i = 2;            

while (i <= N) {
    let isPrime = true;            
    let j = 2;
    while (j <= Math.sqrt(i)) {    
        if (i % j === 0) {
            isPrime = false;
            break;
        }
        j++;
    }

    if (isPrime) {
        result += i + " ";
    }

    i++;
}

alert(result.trim());
