const button = document.getElementById("checkButton");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  const now = new Date().toLocaleString("it-IT");
  message.textContent = `JavaScript funziona. Test eseguito il ${now}.`;
});
