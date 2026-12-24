import { useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import WeatherCard from './components/WeatherCard.jsx';
import { getWeather } from './services/weatherApi.js';

export default function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (city) => {
    setWeather(null);
    if (!city) {
      setError('Please enter a city name.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      setWeather(await getWeather(city));
    } catch (err) {
      // fetch throws a TypeError when the network is unavailable
      setError(err instanceof TypeError ? 'No connection. Check your internet and try again.' : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <h1>Weather</h1>
      <SearchBar onSearch={handleSearch} loading={loading} />
      {loading && <p role="status">Loading weather…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {weather && <WeatherCard data={weather} />}
    </main>
  );
}
