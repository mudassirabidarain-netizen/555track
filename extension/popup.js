const amazonToggle = document.querySelector("#amazonToggle");
const aliToggle = document.querySelector("#aliToggle");
const amazonStatus = document.querySelector("#amazonStatus");

amazonToggle.addEventListener("click", () => {
  amazonToggle.classList.toggle("on");
  amazonStatus.textContent = amazonToggle.classList.contains("on")
    ? "Amazon checker is currently idle."
    : "Amazon checker is paused.";
});

aliToggle.addEventListener("click", () => {
  aliToggle.classList.toggle("on");
  const text = document.querySelector(".paused");
  text.innerHTML = aliToggle.classList.contains("on")
    ? "<strong>Active</strong> — AliExpress tracking checks are running."
    : "<strong>Paused</strong> — turn on to upload AliExpress tracking automatically.";
});

document.querySelector("#sync").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.innerHTML = "<span>↻</span>Syncing recent orders...";
  setTimeout(() => {
    button.innerHTML = "<span>↻</span>Sync recent orders";
    amazonStatus.textContent = "Sync complete. No new orders found.";
  }, 900);
});

document.querySelector("#refresh").addEventListener("click", () => {
  amazonStatus.textContent = "Account connection refreshed.";
});

document.querySelector("#diagnostics").addEventListener("click", () => {
  alert("555Track diagnostics: Amazon connection OK");
});
