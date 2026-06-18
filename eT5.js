
let findLargeNumber = function (a,b,c){

    let largestNumber = a>b ? a>c ? `This is the largest number ${a}`: `This is the largest number ${c}`: 
    b>c ? `This is the largest number ${b}` : `This is the largest number ${c}`;
    console.log(largestNumber);
}


findLargeNumber(900,300,88);