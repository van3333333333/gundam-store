let revenueChart = null;

async function loadStats() {
  try {
    const response = await fetch("/api/orders/stats");
    const stats = await response.json();

    updateStatsUI(stats);

  } catch (error) {
    console.error("Lỗi load thống kê:", error);
  }
}

function updateStatsUI(stats) {
  document.getElementById("totalOrders").innerText =
    stats.totalOrders || 0;

  document.getElementById("totalRevenue").innerText =
    Number(stats.totalRevenue || 0).toLocaleString("vi-VN") + "₫";

  document.getElementById("totalProducts").innerText =
    stats.totalProductsSold || 0;
}

async function loadChart() {
  try {
    const response = await fetch("/api/orders/revenue-chart");
    const data = await response.json();

    renderChart(
      ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
      data,
      "Doanh thu theo tháng"
    );

  } catch (error) {
    console.error("Lỗi load chart:", error);
  }
}

function buildFilteredChartData(type, orders) {
  if (type === "day") {
    const hours = Array(24).fill(0);

    orders.forEach(order => {
      const hour = new Date(order.createdAt).getHours();
      hours[hour] += Number(order.total || 0);
    });

    return {
      labels: hours.map((_, index) => index + "h"),
      data: hours,
      label: "Doanh thu theo giờ"
    };
  }

  if (type === "month") {
    const monthValue = Number(document.getElementById("filterMonth").value);
    const yearValue = Number(document.getElementById("filterYear").value);
    const daysInMonth = new Date(yearValue, monthValue, 0).getDate();
    const days = Array(daysInMonth).fill(0);

    orders.forEach(order => {
      const day = new Date(order.createdAt).getDate();
      days[day - 1] += Number(order.total || 0);
    });

    return {
      labels: days.map((_, index) => "Ngày " + (index + 1)),
      data: days,
      label: "Doanh thu theo ngày"
    };
  }

  const months = Array(12).fill(0);

  orders.forEach(order => {
    const month = new Date(order.createdAt).getMonth();
    months[month] += Number(order.total || 0);
  });

  return {
    labels: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
    data: months,
    label: "Doanh thu theo tháng"
  };
}

function renderChart(labels, data, label) {
  const ctx = document.getElementById("revenueChart");

  if (revenueChart) {
    revenueChart.destroy();
  }

  revenueChart = new Chart(ctx, {
    type: "bar",

    data: {
      labels: labels,

      datasets: [
        {
          label: label,
          data: data,
          backgroundColor: "rgba(14, 165, 233, 0.45)",
          borderColor: "#0284c7",
          borderWidth: 1,
          borderRadius: 10
        }
      ]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          labels: {
            color: "#1f2937",
            font: {
              family: "Poppins",
              size: 13,
              weight: "700"
            }
          }
        }
      },

      scales: {
        x: {
          ticks: {
            color: "#475569"
          },
          grid: {
            color: "rgba(15,23,42,0.08)"
          }
        },

        y: {
          ticks: {
            color: "#475569"
          },
          grid: {
            color: "rgba(15,23,42,0.08)"
          }
        }
      }
    }
  });
}

function changeFilterType() {
  const type = document.getElementById("filterType").value;

  const dateGroup = document.getElementById("dateGroup");
  const monthGroup = document.getElementById("monthGroup");
  const yearGroup = document.getElementById("yearGroup");

  dateGroup.style.display = "none";
  monthGroup.style.display = "none";
  yearGroup.style.display = "none";

  if (type === "day") {
    dateGroup.style.display = "flex";
  }

  if (type === "month") {
    monthGroup.style.display = "flex";
    yearGroup.style.display = "flex";
  }

  if (type === "year") {
    yearGroup.style.display = "flex";
  }
}

async function filterStats() {
  const type = document.getElementById("filterType").value;
  const date = document.getElementById("filterDate").value;
  const month = document.getElementById("filterMonth").value;
  const year = document.getElementById("filterYear").value;

  let url = "/api/orders/stats-filter?type=" + type;

  if (type === "day") {
    if (!date) {
      alert("Vui lòng chọn ngày");
      return;
    }

    url += "&date=" + date;
  }

  if (type === "month") {
    if (!month || !year) {
      alert("Vui lòng nhập tháng và năm");
      return;
    }

    url += "&month=" + month + "&year=" + year;
  }

  if (type === "year") {
    if (!year) {
      alert("Vui lòng nhập năm");
      return;
    }

    url += "&year=" + year;
  }

  try {
    const response = await fetch(url);
    const stats = await response.json();

    updateStatsUI(stats);
    const chartData = buildFilteredChartData(type, stats.orders || []);

    renderChart(
      chartData.labels,
      chartData.data,
      chartData.label
    );

  } catch (error) {
    console.error("Lỗi lọc thống kê:", error);
  }
}

async function resetStats() {
  document.getElementById("filterDate").value = "";
  document.getElementById("filterMonth").value = "";
  document.getElementById("filterYear").value = "";

  await loadStats();
  await loadChart();
}

loadStats();
loadChart();
changeFilterType();
