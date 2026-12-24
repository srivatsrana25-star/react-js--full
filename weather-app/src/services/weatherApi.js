// Turns a failed HTTP response into an error. Uses a Promise chain.
const getJson = (url) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error('The weather service is not responding. Try again shortly.');
    return res.json();
  });

// Uses async / await: find the city, then get its weather.
export const getWeather = async (city) => {
  const place = await getJson(
    `https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(city)}`
  );
  if (!place.results?.length) {
    throw new Error(`We couldn't find "${city}". Check the spelling and try again.`);
  }

  const { latitude, longitude, name, country } = place.results[0];
  const { current } = await getJson(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      '&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code'
  );

  return { name, country, ...current };
};
