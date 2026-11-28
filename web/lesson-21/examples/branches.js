const pizza = 0;
const people = 7;
const noPizza = pizza === 0;
console.log(noPizza);
if (noPizza) {
  console.log('Пиццы нет');
} else if (people > 6 && pizza <= 2) {
  console.log('Пиццы мало');
} else {
  console.log('Заказ принят');
}
