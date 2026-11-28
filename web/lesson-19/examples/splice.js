const bag = ["карта", "яблоко", "груша", "ключ"];
console.log(JSON.stringify(bag));
const removed = bag.splice(1, 2);
console.log(JSON.stringify(removed));
console.log(JSON.stringify(bag));
