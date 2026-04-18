const message = document.getElementById("message");
const button = document.getElementById("changeTextBtn");

if (message && button) {
	button.addEventListener("click", () => {
		message.textContent = "מעולה! גם JavaScript עובד.";
	});
}
