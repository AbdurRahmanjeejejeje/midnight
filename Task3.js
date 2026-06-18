let placeOrder = returnFunction => returnFunction();
let callBack = () => 'Order received';

console.log(placeOrder(callBack));