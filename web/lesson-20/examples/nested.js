const game = {
  'blue team': { name: 'Луна', items: ['меч', 'щит'] },
};
const player = game['blue team'];
console.log(JSON.stringify(player));
console.log(JSON.stringify(player.items));
console.log(player.items[0]);
