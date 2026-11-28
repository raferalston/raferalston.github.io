const player = { name: 'Луна', score: 2 };
const keys = Object.keys(player);
console.log(JSON.stringify(keys));
console.log(player[0]);
console.log(player[keys[0]]);
