const bag = ["карта"];
console.log(JSON.stringify(bag));
const size = bag.push("ключ");
console.log(size, JSON.stringify(bag));
const removed = bag.pop();
console.log(removed, JSON.stringify(bag));
