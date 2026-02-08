import React, { useState } from "react";
import Axios from "axios";
import { FaGlobeAmericas } from "react-icons/fa";

function CountryInfo() {
  const [country, setCountry] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCountryData = async () => {
    try {
      if (!country) {
        setError("Please enter a country name");
        return;
      }
      setLoading(true);
      setError("");
      const response = await Axios.get(
        `https://restcountries.com/v3.1/name/${country}?fullText=true`
      );
      setData(response.data[0]);
    } catch {
      setError("Country not found. Please check the name and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-12
      bg-linear-to-r from-blue-100 via-purple-100 to-pink-100
      animate-gradient bg-size-[200%_200%]">

      {/* Title */}
      <h1 className="flex items-center gap-3 text-4xl md:text-5xl font-extrabold mb-8 animate-float">
        <FaGlobeAmericas className="text-blue-600 drop-shadow-lg" />
        <span className="text-transparent bg-clip-text
    bg-linear-to-r from-blue-600 via-purple-600 to-pink-600">
          Country Info
        </span>
      </h1>


      {/* Search Bar */}
      <div className="flex gap-4 w-full max-w-md mb-6">
        <input
          type="text"
          placeholder="Enter country name..."
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border border-gray-300
            focus:outline-none focus:ring-2 focus:ring-purple-400
            focus:scale-[1.02] transition-all duration-300 shadow-sm"
        />
        <button
          onClick={fetchCountryData}
          className="px-6 py-3 rounded-xl font-semibold text-white
            bg-linear-to-r from-blue-500 to-purple-600
            hover:from-purple-600 hover:to-pink-600
            hover:scale-105 active:scale-95
            transition-all duration-300 shadow-lg"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-6 flex flex-col items-center gap-3 animate-pulse">
          <div className="w-10 h-10 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Fetching country data...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="text-red-500 mt-4 font-semibold animate-shake">
          {error}
        </p>
      )}

      {/* Country Card */}
      {data && (
        <div className="relative mt-10 animate-fadeInUp">

          {/* Gradient Border */}
          <div className="absolute -inset-1 rounded-2xl
            bg-linear-to-r from-blue-500 via-purple-500 to-pink-500
            blur opacity-70 animate-gradient"></div>

          <div className="relative bg-white/80 backdrop-blur-xl
  p-6 rounded-2xl w-full max-w-md shadow-2xl
  hover:scale-[1.02] transition-transform duration-500">


            <img
              src={data.flags.png}
              className="w-40 mx-auto mb-6 rounded-lg shadow-md
    transition-transform duration-500 hover:scale-110"
              alt="flag"
            />


            <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">
              {data.name.common}
            </h2>

            <div className="space-y-2 text-gray-700">
              <p><strong>Capital:</strong> {data.capital?.[0] || "N/A"}</p>
              <p><strong>Population:</strong> {data.population.toLocaleString()}</p>
              <p><strong>Region:</strong> {data.region}</p>
              <p><strong>Subregion:</strong> {data.subregion}</p>
              <p>
                <strong>Languages:</strong>{" "}
                {data.languages ? Object.values(data.languages).join(", ") : "N/A"}
              </p>
              <p>
                <strong>Currencies:</strong>{" "}
                {data.currencies
                  ? Object.values(data.currencies).map(c => c.name).join(", ")
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CountryInfo;
