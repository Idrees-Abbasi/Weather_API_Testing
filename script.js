async function getWeather() {
  let city = document.getElementById("city").value;
  let apiKey = "2a08b4e0bf4bb82897a84755a2da1345"; // apna OpenWeatherMap ka API key yahan dalna
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }
    let data = await response.json();

    let weatherInfo = `
      <p><strong>City:</strong> ${data.name}</p>
      <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
      <p><strong>Weather:</strong> ${data.weather[0].description}</p>
    `;
    document.getElementById("weather").innerHTML = weatherInfo;
  } catch (error) {
    document.getElementById("weather").innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}
