
const dialog = document.getElementById("info-dialog");
const openButton = document.getElementById("open-dialog");
const closeButton = document.getElementById("close-dialog");

openButton.addEventListener("click", () => {
  dialog.showModal();
});

closeButton.addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
