const defaultOrders = [
  ["19/12/2026","Wireless LED Desk Lamp","Amazon","Peter Adams","€14.99","555TRK001245","In transit"],
  ["18/12/2026","Compact Kitchen Scale","Amazon","Hannah Lee","€11.89","555TRK001244","Delivered"],
  ["18/12/2026","Bluetooth Headphones","AliExpress","Marco Stein","€24.49","555TRK001243","In transit"],
  ["17/12/2026","USB-C Charging Cable","Amazon","Sheila Weber","€8.99","555TRK001242","Pending"],
  ["17/12/2026","Protective Phone Case","eBay","Pascal Jürgens","€12.49","555TRK001241","Delivered"]
];
const storedOrders = localStorage.getItem("555track-demo-orders");
const orders = storedOrders ? JSON.parse(storedOrders) : defaultOrders;

function renderOrders(rows) {
  document.querySelector("#ordersBody").innerHTML = rows.map((row, index) => `
  <tr>
    <td><strong>${row[0]}</strong><small>Order #${row[5].slice(-4)}</small></td>
    <td><b class="product-thumb">▰</b><strong>${row[1]}</strong></td>
    <td>${row[2]}</td><td>${row[3]}</td><td><strong>${row[4]}</strong></td>
    <td><a href="tracking.html">${row[5]}</a></td>
    <td><span class="status ${row[6].toLowerCase().replace(" ", "-")}">${row[6]}</span></td>
    <td><button class="row-action" data-order="${index}">${row[6] === "Delivered" ? "View" : "Convert"}</button></td>
  </tr>`).join("");

  document.querySelectorAll(".row-action").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.order);
      if (orders[index][6] !== "Delivered") {
        orders[index][6] = "In transit";
        localStorage.setItem("555track-demo-orders", JSON.stringify(orders));
        renderOrders(orders);
      }
      window.location.href = "tracking.html";
    });
  });
}

renderOrders(orders);

const searchInput = document.querySelector(".search input");
const statusFilter = document.querySelector(".filters select");
document.querySelector(".filters .btn").addEventListener("click", () => {
  const query = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;
  const filtered = orders.filter((row) => {
    const matchesQuery = !query || row.join(" ").toLowerCase().includes(query);
    const matchesStatus = status === "All statuses" || row[6] === status;
    return matchesQuery && matchesStatus;
  });
  renderOrders(filtered);
});
