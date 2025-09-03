// let chartInstance = null;
// let prices = [];
// let spans = [];

// async function addPrice() {
//   const price = document.getElementById("priceInput").value;
//   if (!price) return;

//   prices.push(Number(price));
//   document.getElementById("priceInput").value = "";

//   // Send updated prices to backend
//   const response = await fetch("http://127.0.0.1:5000/calculate", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ prices: prices })
//   });

//   const data = await response.json();
//   spans = data.spans;

//   // Show text output
//   document.getElementById("output").innerHTML =
//     `<b>Prices:</b> ${prices.join(", ")}<br><b>Spans:</b> ${spans.join(", ")}`;

//   // Draw chart
//   const ctx = document.getElementById("chart").getContext("2d");
//   if (chartInstance) {
//     chartInstance.destroy(); // clear old chart
//   }

//   chartInstance = new Chart(ctx, {
//     type: "bar",
//     data: {
//       labels: prices.map((p, i) => `Day ${i+1} (${p})`),
//       datasets: [
//         {
//           label: "Stock Span",
//           data: spans,
//           backgroundColor: "rgba(75, 192, 192, 0.7)",
//           borderColor: "rgba(75, 192, 192, 1)",
//           borderWidth: 1
//         }
//       ]
//     },
//     options: {
//       responsive: true,
//       plugins: {
//         legend: { display: true, position: "top" }
//       },
//       scales: {
//         y: {
//           beginAtZero: true,
//           title: { display: true, text: "Span (Days)" }
//         },
//         x: {
//           title: { display: true, text: "Stock Prices by Day" }
//         }
//       }
//     }
//   });
// }
let chartInstance = null;
let prices = [];
let spans = [];
let liveInterval = null;

// Function to update chart with backend results
async function updateChart() {
  const response = await fetch("http://127.0.0.1:5000/calculate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prices: prices })
  });

  const data = await response.json();
  spans = data.spans;

  // Show text output
  document.getElementById("output").innerHTML =
    `<b>Prices:</b> ${prices.join(", ")}<br><b>Spans:</b> ${spans.join(", ")}`;

  // Draw chart
  const ctx = document.getElementById("chart").getContext("2d");
  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: prices.map((p, i) => `Day ${i+1} (${p})`),
      datasets: [
        {
          label: "Stock Span",
          data: spans,
          backgroundColor: "rgba(75, 192, 192, 0.7)",
          borderColor: "rgba(75, 192, 192, 1)",
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true, position: "top" } },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: "Span (Days)" }
        },
        x: {
          title: { display: true, text: "Stock Prices by Day" }
        }
      }
    }
  });
}

// Add price manually
async function addPrice() {
  const price = document.getElementById("priceInput").value;
  if (!price) return;
  prices.push(Number(price));
  document.getElementById("priceInput").value = "";
  updateChart();
}

// Start Live Mode
function startLive() {
  if (liveInterval) return; // already running

  liveInterval = setInterval(() => {
    const randomPrice = Math.floor(Math.random() * 200) + 50; // random price between 50–250
    prices.push(randomPrice);
    updateChart();
  }, 2000); // every 2 seconds
}

// Stop Live Mode
function stopLive() {
  clearInterval(liveInterval);
  liveInterval = null;
}
