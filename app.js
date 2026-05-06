const countrySelect =
  document.getElementById(
    "countrySelect"
  );

const insightText =
  document.getElementById(
    "insightText"
  );

const lineCtx =
  document.getElementById(
    "lineChart"
  );

const barCtx =
  document.getElementById(
    "barChart"
  );

const countryImage =
  document.getElementById(
    "countryImage"
  );

const countryTitle =
  document.getElementById(
    "countryTitle"
  );

const countryDescription =
  document.getElementById(
    "countryDescription"
  );

const giniValue =
  document.getElementById(
    "giniValue"
  );

const populationValue =
  document.getElementById(
    "populationValue"
  );

const issueValue =
  document.getElementById(
    "issueValue"
  );

const averageGini =
  document.getElementById(
    "averageGini"
  );

const selectedCountryCard =
  document.getElementById(
    "selectedCountryCard"
  );

const themeToggle =
  document.getElementById(
    "themeToggle"
  );

let lineChart;
let barChart;

function createCharts(countryKey) {

  const country =
    inequalityData[countryKey];

  if (lineChart) {
    lineChart.destroy();
  }

  if (barChart) {
    barChart.destroy();
  }

  // LINE CHART

  lineChart = new Chart(lineCtx, {

    type: "line",

    data: {

      labels: country.years,

      datasets: [{

        label:
          `${country.label} Gini Coefficient`,

        data: country.values,

        borderWidth: 3,

        tension: 0.3

      }]

    },

    options: {

      responsive: true,

      plugins: {

        legend: {
          display: true
        }

      },

      scales: {

        y: {
          beginAtZero: false
        }

      }

    }

  });

  // BAR CHART

  barChart = new Chart(barCtx, {

    type: "bar",

    data: {

      labels: [
        "South Africa",
        "Kenya",
        "World Average"
      ],

      datasets: [{

        label:
          "Latest Gini Value",

        data: [
          inequalityData.southAfrica.values.at(-1),
          inequalityData.kenya.values.at(-1),
          inequalityData.world.values.at(-1)
        ],

        borderWidth: 1

      }]

    },

    options: {

      responsive: true,

      scales: {

        y: {
          beginAtZero: false
        }

      }

    }

  });

  // UPDATE PROFILE

  countryImage.src =
    country.image;

  countryTitle.textContent =
    country.label;

  countryDescription.textContent =
    country.description;

  giniValue.textContent =
    country.values.at(-1);

  populationValue.textContent =
    country.population;

  issueValue.textContent =
    country.issue;

  // UPDATE STATS

  averageGini.textContent =
    country.values.at(-1);

  selectedCountryCard.textContent =
    country.label;

  // UPDATE INSIGHT

  insightText.textContent =
    country.insight;
}

// INITIAL LOAD

createCharts("southAfrica");

// COUNTRY CHANGE

countrySelect.addEventListener(
  "change",
  (e) => {
    createCharts(e.target.value);
  }
);

// DARK MODE

themeToggle.addEventListener(
  "click",
  () => {

    document.body.classList.toggle(
      "dark-mode"
    );

    if (
      document.body.classList.contains(
        "dark-mode"
      )
    ) {

      themeToggle.textContent =
        "☀️ Light Mode";

    } else {

      themeToggle.textContent =
        "🌙 Dark Mode";

    }

  }
);