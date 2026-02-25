import React from "react";

function CountryCard({ country }) {

  const { name, capital, population, region, flags } = country;

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4">

      <img
        src={flags.png}
        alt={name.common}
        className="w-full h-40 object-cover rounded-md mb-4"
      />

      <h3 className="text-lg font-bold text-gray-800 mb-2">
        {name.common}
      </h3>

      <p className="text-sm text-gray-600">
        <span className="font-semibold">Capital:</span> {capital ? capital[0] : "N/A"}
      </p>

      <p className="text-sm text-gray-600">
        <span className="font-semibold">Population:</span> {population.toLocaleString()}
      </p>

      <p className="text-sm text-gray-600">
        <span className="font-semibold">Region:</span> {region}
      </p>

    </div>
  );
}

export default CountryCard;