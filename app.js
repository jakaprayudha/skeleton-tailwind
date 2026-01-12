// ⭐ Skeleton Settings
const SKELETON_METRICS = 4;   // jumlah metric skeleton
const SKELETON_TABLE_ROWS = 8; // jumlah baris skeleton table


// --------------------------
//  Generate Skeleton Metrics
// --------------------------
const skeletonMetricsWrapper = document.getElementById("skeletonMetrics");

skeletonMetricsWrapper.innerHTML = Array(SKELETON_METRICS)
  .fill(
    `
    <div class="bg-white p-6 rounded-lg shadow">
      <div class="h-5 w-1/3 bg-gray-300 rounded skeleton"></div>
      <div class="h-10 w-1/2 bg-gray-300 rounded mt-3 skeleton"></div>
    </div>
  `
  )
  .join("");


// --------------------------
//  Generate Skeleton Table Rows
// --------------------------
const skeletonTableWrapper = document.getElementById("skeletonTableRows");

skeletonTableWrapper.innerHTML = Array(SKELETON_TABLE_ROWS)
  .fill(`<div class="h-4 w-full bg-gray-300 rounded mb-3 skeleton"></div>`)
  .join("");



// --------------------------
//  Real Data Simulation
// --------------------------
const metrics = [
  { title: "Total Users", value: "12,430" },
  { title: "Monthly Orders", value: "1,245" },
  { title: "Revenue", value: "Rp 252.500.000" },
  { title: "Pending Tickets", value: "14" }
];

const transactions = [
  { item: "Paracetamol 500mg", qty: 200, price: "Rp 1.200.000" },
  { item: "Infusion Pump", qty: 3, price: "Rp 22.000.000" },
  { item: "Blood Pressure Monitor", qty: 12, price: "Rp 5.700.000" },
  { item: "Masker Medis", qty: 500, price: "Rp 3.500.000" },
  { item: "Hand Sanitizer 1L", qty: 100, price: "Rp 2.900.000" }
];


// --------------------------
//  Show Real Data After Delay
// --------------------------
setTimeout(() => {

  document.getElementById("skeletonWrapper").classList.add("hidden");
  document.getElementById("realContent").classList.remove("hidden");

  // Load Metrics
  document.getElementById("metricCards").innerHTML = metrics
    .map(m => `
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-gray-500 text-sm">${m.title}</h3>
        <h2 class="text-3xl font-bold mt-2">${m.value}</h2>
      </div>
    `)
    .join("");

  // Load Table
  document.getElementById("transactionTable").innerHTML = transactions
    .map(t => `
      <tr class="border-b">
        <td class="p-3">${t.item}</td>
        <td class="p-3">${t.qty}</td>
        <td class="p-3">${t.price}</td>
      </tr>
    `)
    .join("");

}, 2000);