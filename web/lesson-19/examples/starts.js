const queue = ["карта"];
console.log(JSON.stringify(queue));
const size = queue.unshift("ключ");
console.log(size, JSON.stringify(queue));
const removed = queue.shift();
console.log(removed, JSON.stringify(queue));
