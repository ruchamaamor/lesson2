// חלק א
//א1
function square(n) {
    return n ** 2;
}
console.log(square(5));
//א2
function greet(name, greeting="שלום"){
    return `greeting ${name}`;
}
//א3
function calculate(x, y, operation){
   return operation(x,y);
}
calculate(5, 2, (x, y) => x + y);
calculate(5, 2, (x, y) => x - y);
calculate(5, 2, (x, y) => x * y);
