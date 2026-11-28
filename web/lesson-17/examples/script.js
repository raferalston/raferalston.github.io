console.log("Скрипт подключён");
const button = document.getElementById("send");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.textContent = "Сигнал отправлен!";
  console.log("Кнопка нажата");
});
