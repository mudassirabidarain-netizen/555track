const tabs = document.querySelectorAll(".settings-tabs button");
tabs.forEach((tab) => tab.addEventListener("click", () => {
  tabs.forEach((item) => item.classList.remove("active"));
  tab.classList.add("active");
  showSettingsToast(`${tab.textContent} settings selected`);
}));

document.querySelectorAll(".account-card > button").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".account-card").remove();
    showSettingsToast("Marketplace account removed");
  });
});

document.querySelector(".add-account").addEventListener("click", () => {
  showSettingsToast("Demo connection flow opened");
});

document.querySelector("#billingTab").addEventListener("click", () => {
  location.href = "billing.html";
});

function showSettingsToast(message) {
  const toast = document.querySelector("#settingsToast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showSettingsToast.timer);
  showSettingsToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}
