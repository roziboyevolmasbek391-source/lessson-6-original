function Maxx(a, b, c) {
    let max = a;

    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }

    return max;
}


console.log(Maxx(12, 45, 30)); 
