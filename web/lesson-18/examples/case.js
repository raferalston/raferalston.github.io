const title = "лУНа";
const lower = title.toLowerCase();
const first = lower[0].toUpperCase();
const ready = first + lower.slice(1);
console.log(ready, typeof ready);
console.log(title);
