/* =========================================================
   BRAND CHART — BAR CHART (CLEAN, PROFESSIONAL)
   ========================================================= */

new Chart(document.getElementById('brandChart'), {
  type: 'bar',
  data: {
    labels: ['Apple', 'Dell', 'HP', 'Acer', 'Lenovo', 'Asus'],
    datasets: [{
      label: 'Average Battery Health (%)',
      data: [90, 82, 81, 79, 80, 70],
      backgroundColor: '#4f46e5'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Laptop Brand'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Average Battery Health (%)'
        },
        min: 60,
        max: 100
      }
    }
  }
});

/* =========================================================
   CHARGING CYCLES vs BATTERY HEALTH — LINE CHART
   (MATCHES PYTHON GRAPH STYLE)
   ========================================================= */

// X-axis: Charging cycles (many points, realistic spread)
const chargingCycles = [
  180, 200, 220, 250, 280, 310, 340, 370, 400, 420,
  450, 480, 500, 520, 550, 580, 610, 640, 670, 700,
  730, 760, 790, 820, 850, 880, 920
];

// Y-axis: Battery health (jagged, non-linear decline)
const batteryHealth = [
  97, 98, 95, 94, 92, 90, 88, 92, 90, 85,
  86, 84, 82, 74, 80, 77, 75, 78, 74, 77,
  70, 68, 78, 64, 61, 58, 55
];

new Chart(document.getElementById('usageChart'), {
  type: 'line',
  data: {
    labels: chargingCycles,
    datasets: [{
      label: 'Average Battery Health (%)',
      data: batteryHealth,
      borderColor: '#2563eb',
      borderWidth: 2,
      fill: false,
      tension: 0,        // ❗ No smoothing (raw line)
      pointRadius: 0     // ❗ No dots (matches Python style)
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Charging Cycles'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Average Battery Health (%)'
        },
        min: 50,
        max: 100
      }
    }
  }
});
