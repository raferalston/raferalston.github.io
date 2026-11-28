const items = ["ключ"];
console.log(items[1]);
items[3] = "карта";
console.log(items.length);
const entries = Object.entries(items);
console.log(JSON.stringify(entries));
