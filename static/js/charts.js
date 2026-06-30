// =====================================================
// KPK Crime Dashboard
// charts.js
// =====================================================

// -----------------------------
// Line Chart - Average Crime Rate
// -----------------------------
const years = dashboardData.years;
const avgRates = dashboardData.avg_rates;

const topLabels = dashboardData.top_labels;
const topValues = dashboardData.top_values;

const pieLabels = dashboardData.pie_labels;
const pieValues = dashboardData.pie_values;
const trendCtx = document.getElementById("trendChart");

if (trendCtx) {

    new Chart(trendCtx, {

        type: "line",

        data: {

            labels: years,

            datasets: [{

                label: "Average Crime Rate",

                data: avgRates,

                borderColor: "#2563eb",

                backgroundColor: "rgba(37,99,235,0.15)",

                borderWidth: 3,

                fill: true,

                tension: 0.4,

                pointRadius: 5,

                pointHoverRadius: 8,

                pointBackgroundColor: "#2563eb"

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: true,

                    position: "top"

                },

                tooltip: {

                    enabled: true

                }

            },

            scales: {

                y: {

                    beginAtZero: true,

                    title: {

                        display: true,

                        text: "Crime Rate"

                    }

                },

                x: {

                    title: {

                        display: true,

                        text: "Year"

                    }

                }

            }

        }

    });

}

// -----------------------------
// Bar Chart - Top Crime Types
// -----------------------------

const topCtx = document.getElementById("topCrimeChart");

if (topCtx) {

    new Chart(topCtx, {

        type: "bar",

        data: {

            labels: topLabels,

            datasets: [{

                label: "Average Crime Rate",

                data: topValues,

                backgroundColor: [

                    "#2563eb",

                    "#3b82f6",

                    "#60a5fa",

                    "#93c5fd",

                    "#1d4ed8",

                    "#0ea5e9",

                    "#0284c7",

                    "#38bdf8",

                    "#7dd3fc",

                    "#bae6fd"

                ],

                borderRadius: 8

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: false

                }

            },

            scales: {

                y: {

                    beginAtZero: true,

                    title: {

                        display: true,

                        text: "Crime Rate"

                    }

                }

            }

        }

    });

}

// =====================================================
// Dashboard Animation
// =====================================================

const cards = document.querySelectorAll(".summary-card");

cards.forEach((card, index) => {

    card.style.opacity = 0;

    card.style.transform = "translateY(20px)";

    setTimeout(() => {

        card.style.transition = "0.6s";

        card.style.opacity = 1;

        card.style.transform = "translateY(0px)";

    }, index * 150);

});
const pieCtx = document.getElementById("pieChart");

if (pieCtx) {

    new Chart(pieCtx, {

        type: "pie",

        data: {

            labels: pieLabels,

            datasets: [{

                data: pieValues,

                backgroundColor: [

                    "#2563eb",

                    "#60a5fa",

                    "#38bdf8",

                    "#0ea5e9",

                    "#0284c7",

                    "#7dd3fc"

                ]

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false

        }

    });

}