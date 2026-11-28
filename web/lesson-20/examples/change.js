const player = { name: 'Луна', score: 2 };
console.log(JSON.stringify(player));
player.score += 1;
console.log(JSON.stringify(player));
player['role'] = 'маг';
console.log(JSON.stringify(player));
delete player.role;
console.log(JSON.stringify(player));
