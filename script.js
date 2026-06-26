async function getWeather() {

  const city = document.getElementById("cityInput").value;

  const apiKey = "faa57af52ce0abfa08a30b32e798015e";

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {

    const response = await fetch(url);

    const data = await response.json();

    if (data.cod === "404") {
      document.getElementById("weatherResult").innerHTML =
        "<p>City not found</p>";
      return;
    }

    document.getElementById("weatherResult").innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡️ Temperature: ${data.main.temp} °C</p>
      <p>☁️ Weather: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
    `;

  } catch (error) {

    document.getElementById("weatherResult").innerHTML =
      "<p>Error fetching data</p>";

  }
}