const describe = (code) => {
  if (code === 0) return ['Clear sky', '☀️'];
  if (code <= 3) return ['Partly cloudy', '⛅'];
  if (code <= 48) return ['Fog', '🌫️'];
  if (code <= 67) return ['Rain', '🌧️'];
  if (code <= 77) return ['Snow', '❄️'];
  if (code <= 82) return ['Rain showers', '🌦️'];
  if (code <= 86) return ['Snow showers', '🌨️'];
  return ['Thunderstorm', '⛈️'];
};

export default function WeatherCard({ data }) {
  const [label, icon] = describe(data.weather_code);

  return (
    <section className="card">
      <h2>{data.name}{data.country && `, ${data.country}`}</h2>
      <p className="temp">{icon} {Math.round(data.temperature_2m)}°C</p>
      <p>{label}</p>
      <dl>
        <div><dt>Feels like</dt><dd>{Math.round(data.apparent_temperature)}°C</dd></div>
        <div><dt>Humidity</dt><dd>{data.relative_humidity_2m}%</dd></div>
        <div><dt>Wind</dt><dd>{data.wind_speed_10m} km/h</dd></div>
      </dl>
    </section>
  );
}
