const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");
const message = document.getElementById("message");
const loader = document.getElementById("loader");
const compareBtn = document.getElementById("compareBtn");
const comparison = document.getElementById("comparison");

const country1Input = document.getElementById("country1");
const country2Input = document.getElementById("country2");

const API_URL = "https://restcountries.com/v3.1/name/";

function showLoader() {
  loader.classList.remove("hidden");
}

function hideLoader() {
  loader.classList.add("hidden");
}

function showMessage(text, color = "red") {
  message.textContent = text;
  message.style.color = color;
}

function clearMessage() {
  message.textContent = "";
}

async function fetchCountry(countryName) {
  try {
    showLoader();

    const response = await fetch(`${API_URL}${countryName}`);if (!response.ok) {
      throw new Error("Country not found");
    }

    const data = await response.json();

    return data[0];
  }
  catch (error) {
    showMessage(error.message);
    return null;
  }
  finally {
    hideLoader();
  }
}

function createCountryCard(country) {
  return `
    <div class="card">
      <img src="${country.flags.png}" alt="flag">
      <h2>${country.name.common}</h2>
      <p><strong>Capital:</strong> ${country.capital?.[0] || "N/A"}</p>
      <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
      <p><strong>Region:</strong> ${country.region}</p>
      <p><strong>Timezone:</strong> ${country.timezones[0]}</p>
    </div>
  `;
}

searchBtn.addEventListener("click", async () => {

  const countryName = countryInput.value.trim();

  result.innerHTML = "";
  clearMessage();

  // Edge case handling for empty input
  if (!countryName) {
    showMessage("Please enter a country name");
    return;
  }

  const country = await fetchCountry(countryName);

  if (country) {
    result.innerHTML = createCountryCard(country);
  }
});

compareBtn.addEventListener("click", async () => {

  const first = country1Input.value.trim();
  const second = country2Input.value.trim();

  comparison.innerHTML = "";
  clearMessage(); if (!first || !second) {
    showMessage("Please enter both country names");
    return;
  }

  const country1 = await fetchCountry(first);
  const country2 = await fetchCountry(second);

  if (!country1 || !country2) {
    return;
  }

  comparison.innerHTML = `
    <div class="compare-grid">
      ${createCountryCard(country1)}
      ${createCountryCard(country2)}
    </div>
  `;
});