// 1. Grab HTML elements so JavaScript can read/update them
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const loadingMsg = document.getElementById("loading");
const errorMsg = document.getElementById("error");
const weatherResult = document.getElementById("weatherResult");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

// 2. Run getWeather() when user clicks Search or presses Enter
searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});

// 3. Main async function to fetch weather data
async function getWeather() {
  const city = cityInput.value.trim();

  // Basic check: stop if input box is empty
  if (city === "") {
    showError("Please enter a city name.");
    return;
  }

  // Show loading message and hide old results/errors
  loadingMsg.classList.remove("hidden");
  errorMsg.classList.add("hidden");
  weatherResult.classList.add("hidden");

  const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}`;

  try {
    // Send request to the weather server and wait for response
    const response = await fetch(url);

    // Check if the server returned an error (like 400 City Not Found)
    if (!response.ok) {
      if (response.status === 400) {
        throw new Error("City not found. Check the spelling.");
      } else if (response.status === 401 || response.status === 403) {
        throw new Error("Invalid or disabled API key. Check config.js.");
      } else {
        throw new Error("Something went wrong. Please try again.");
      }
    }

    // Convert the raw server response into a JavaScript object (JSON)
    const data = await response.json();

    // Put the data into the HTML page
    cityName.textContent = data.location.name + ", " + data.location.country;
    temperature.textContent = Math.round(data.current.temp_c) + "°C";
    condition.textContent = data.current.condition.text;
    humidity.textContent = data.current.humidity + "%";
    windSpeed.textContent = data.current.wind_kph + " km/h";
    weatherIcon.src = "https:" + data.current.condition.icon;

    // Show the weather card
    weatherResult.classList.remove("hidden");
  } catch (error) {
    // Runs if internet is off OR if we threw an error above
    showError(error.message);
  } finally {
    // Always runs at the end to hide the loading text
    loadingMsg.classList.add("hidden");
  }
}

// Helper function to display errors cleanly
function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
}
