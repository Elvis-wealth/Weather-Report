const cityInput = document.getElementById("city");
const button = document.getElementById("btn");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind-speed");
const cityName = document.getElementById("city-name");
const description = document.getElementById("description");

button.addEventListener("click", getreport);

// function getreport() {
//   let city = cityInput.value;
//   let apiKey = "5802d86c46b3a4f635d06ec3d3c1fd4f";
//   let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

//   fetch(url)
//     .then((response) => {
//       return response.json();
//     })
//     .then((data) => {
//       let temp = data.main.temp;
//       console.log(temp);
//     });
// }

async function getreport() {
  try {
    let city = cityInput.value;
    let apiKey = "5802d86c46b3a4f635d06ec3d3c1fd4f";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    let response = await fetch(url);
    let data = await response.json();
    console.log(data);

    if (!response.ok) {
      return error;
    }

    let tempValue = data.main.temp;
    let humidityValue = data.main.humidity;
    let windValue = data.wind.speed;
    let cityNameValue = data.name;
    let descriptionValue = data.sys.country;

    let tempCelsius = (tempValue - 273.15).toFixed(1);
    temp.textContent = `Temperature: ${tempCelsius} °C`;
    humidity.textContent = `Humidity: ${humidityValue}%`;
    wind.textContent = `Wind Speed: ${windValue} m/s`;
    cityName.textContent = `City: ${cityNameValue}`;
    description.textContent = `Country: ${descriptionValue}`;
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }
}
