function showBillingToast(message) {
  const toast = document.querySelector("#billingToast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}
document.querySelector("#updatePlan").addEventListener("click", () => showBillingToast("Plan update demo"));
document.querySelector("#buyCredits").addEventListener("click", () => {
  document.querySelector("#creditCount").textContent = "612";
  showBillingToast("500 demo credits added");
});
document.querySelector("#cancelPlan").addEventListener("click", () => showBillingToast("Cancellation confirmation required"));
