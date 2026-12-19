document.querySelector("#publicTrack").addEventListener("submit", (event) => {
  event.preventDefault();
  const number = document.querySelector("#publicNumber").value.trim();
  if (!number) return;
  document.querySelector("#resultNumber").textContent = number.toUpperCase();
  history.replaceState(null, "", `tracking.html?number=${encodeURIComponent(number)}`);
  document.querySelector("#trackingResult").scrollIntoView({ behavior: "smooth" });
});

const numberFromUrl = new URLSearchParams(location.search).get("number");
if (numberFromUrl) {
  document.querySelector("#publicNumber").value = numberFromUrl;
  document.querySelector("#resultNumber").textContent = numberFromUrl.toUpperCase();
}
