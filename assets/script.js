async function climaTempo() {
  const procurarTempo = document.getElementById("search").value;
  const weatherDataSection = document.getElementById("weather-data");
  weatherDataSection.style.display = "block";
  
  const apiKey = "094b729703c440f8bcae2233c2a26b63";

  if (procurarTempo === "") {
    weatherDataSection.innerHTML = `
      <div>
        <h2>Entrada Vazia!</h2> 
        <p>Por favor, tente novamente com um <u>nome de cidade válido</u>.</p>
      </div>`;
    return;
  }

  document.getElementById("search").value = "";

  const geocodeData = await getLonAndLat();
  if (!geocodeData) return;

  getWeatherData(geocodeData.lon, geocodeData.lat);

  async function getLonAndLat() {
    const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(procurarTempo)},BR&limit=1&appid=${apiKey}`;
    const response = await fetch(geocodeURL);

    if (!response.ok) {
      console.log("Erro na geolocalização:", response.status);
      return null;
    }

    const data = await response.json();
    if (data.length === 0) {
      weatherDataSection.innerHTML = `
        <div>
          <h2>Cidade não encontrada: "${procurarTempo}"</h2>
          <p>Por favor, tente novamente com um <u>nome de cidade válido</u>.</p>
        </div>`;
      return null;
    } else {
      return data[0];
    }
  }

  async function getWeatherData(lon, lat) {
    const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
    const response = await fetch(weatherURL);

    if (!response.ok) {
      console.log("Erro ao buscar clima:", response.status);
      return;
    }

    const data = await response.json();

    weatherDataSection.style.display = "flex";
    weatherDataSection.innerHTML = `
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" 
           alt="${data.weather[0].description}" width="100" />
      <div>
        <h2>${data.name}</h2>
        <p><strong>Temperatura:</strong> ${Math.round(data.main.temp - 273.15)}°C</p>
        <p><strong>Descrição:</strong> ${data.weather[0].description}</p>
      </div>`;
  }
}
