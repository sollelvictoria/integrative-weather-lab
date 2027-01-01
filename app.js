const citySelect = document.querySelector("#city");
const fetchButton = document.querySelector("#fetch-button");
const output = document.querySelector("#output");

async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  output.classList.remove("error");
  output.textContent = "Loading...";

  try {
    const response = await fetch(url);

  
    if (!response.ok) {
      throw new Error(`Request failed with HTTP status ${response.status}`);
    }

    const data = await response.json();
    const weather = data.current_weather;

    
    if (
      !weather ||
      typeof weather.temperature !== "number" ||
      typeof weather.windspeed !== "number"
    ) {
      throw new Error("The weather data is missing or incomplete");
    }

    output.textContent = `Temperature: ${weather.temperature} °C | Wind speed: ${weather.windspeed} km/h`;
  } catch (error) {
    output.classList.add("error");
    output.textContent = `Could not get the weather. ${error.message}.`;
  }
}

fetchButton.addEventListener("click", () => {
  const [lat, lon] = citySelect.value.split(",");
  fetchWeather(lat, lon);
});