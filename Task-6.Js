// An asynchronous function (often written as async function) is a special kind of function 
    // in JavaScript that allows you to perform tasks that take time 
    // (like fetching data from the internet) without stopping or 
    // freezing the rest of the program.
        async function getWeather() {
            const city = document.getElementById("cityInput").value;
            const box = document.getElementById("weather-box");
            if (!city) {
                box.innerHTML = "<p>Please enter a city name.</p>";
                return;
            }
            const API_KEY = "4fb9156b9d1fbfffa5d10ea2ee078074"; // <--- Replace this
            const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
            try {
                           // await - Pauses the function at that line until any response from the URL
                const res = await fetch(URL);
                const data = await res.json();
                            // res.json() converts the response into JavaScript object format.
            // UPDATE UI dynamically
                if (data.cod === "404") {
                    box.innerHTML = "<p>City not found.</p>";
                    return;
                }
                            // UPDATE UI dynamically
                box.innerHTML = `
                    <p class="temp">${data.main.temp}°C</p>
                    <p>${data.weather[0].main}</p>
                    <p>Humidity: ${data.main.humidity}%</p>
                    <p>Wind: ${data.wind.speed} m/s</p>
                `;
            } catch (error) {
                box.innerHTML = "<p>Error fetching data.</p>";
            }
        }