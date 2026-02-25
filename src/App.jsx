import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import CountryList from "./components/CountryList";

function App() {

  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all countries on load
  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags"
      );

      if (!res.ok) throw new Error("Failed to fetch countries");

      const data = await res.json();

      setCountries(data);
      setFilteredCountries(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    const filtered = countries.filter((country) =>
      country.name.common.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredCountries(filtered);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 p-6">

      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        🌍 Country Explorer
      </h1>

      <div className="flex justify-center mb-6">
        <SearchBar onSearch={handleSearch} />
      </div>

      {loading && (
        <p className="text-center text-lg font-medium text-blue-600">
          Loading countries...
        </p>
      )}

      {error && (
        <p className="text-center text-red-600 font-semibold">
          {error}
        </p>
      )}

      {!loading && !error && (
        <CountryList countries={filteredCountries} />
      )}
    </div>
  );
}

export default App;