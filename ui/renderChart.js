let chartInstance = null;

export function renderLanguageChart(langMap) {
  const ctx = document.getElementById("langChart");

  const labels = Object.keys(langMap);
  const values = Object.values(langMap);

  if (labels.length === 0) {
    if (chartInstance) chartInstance.destroy();
    return;
  }

  const total = values.reduce((a, b) => a + b, 0);

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: labels,
      datasets: [
        {
          data: values,
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
        },
        title: {
          display: true,
          text: "Tech Stack Distribution",
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              const value = context.raw;
              const percentage = ((value / total) * 100).toFixed(1);
              return `${context.label}: ${value} repos (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}
