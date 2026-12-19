const backdrop = document.querySelector("#modalBackdrop");
const modalTitle = document.querySelector("#modalTitle");
const modalText = document.querySelector("#modalText");
const accountForm = document.querySelector("#accountForm");
const toast = document.querySelector("#toast");

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const mode = button.dataset.open;
    modalTitle.textContent = mode === "login" ? "Welcome back" : "Create account";
    modalText.textContent = mode === "login" ? "Log in to your 555Track workspace." : "Start your 555Track workspace.";
    accountForm.querySelector("label:first-child").style.display = mode === "login" ? "none" : "grid";
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  });
});

document.querySelector("#modalClose").addEventListener("click", closeModal);
backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

function closeModal() {
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
}

accountForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = accountForm.querySelector('input[type="text"]').value.trim();
  localStorage.setItem("555track-demo-account", JSON.stringify({
    name: name || "Demo Seller",
    email: accountForm.querySelector('input[type="email"]').value.trim()
  }));
  closeModal();
  showToast("Demo account flow opened successfully");
});

document.querySelector("#trackButton").addEventListener("click", () => {
  const number = document.querySelector("#trackingInput").value.trim();
  if (!number) {
    showToast("Enter a tracking number");
    return;
  }
  showToast(`Tracking ${number}: shipment in transit`);
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
