import React, { useState } from "react";

const API_KEY = "651ceb7b7263ff6bcd065c9d935b4cc2";

const App = () => {
  const [coordinates, setCoordinates] = useState({
    latitude: 0,
    longitude: 0,
  });
  function handleLocationSearch(e) {}

  function handleChange(e) {
    setCoordinates({ ...coordinates, [e.target.name]: Number(e.target.value) });
  }
  return (
    <div className="w-screen h-screen flex flex-col bg-gradient-to-b from-blue-300 to-white">
      <div className="mx-auto p-6 bg-white shadow-md rounded-lg ">
        <form onSubmit={handleLocationSearch} className="space-y-4">
          <input
            placeholder={"Latitude"}
            onChange={handleChange}
            name={"latitude"}
            type="number"
            min="-180"
            max="180"
            step="0.01"
            required
            className="
          w-full
          p-3 
          border border-gray-300
          rounded-md focus:outline-none focus:ring-2
          focus:romg-blue-400
          "
          />
          <input
            placeholder={"Longitude"}
            onChange={handleChange}
            type="number"
            min="-90"
            max="90"
            step="0.01"
            required
            className="
          w-full
          p-3 
          border border-gray-300
          rounded-md focus:outline-none focus:ring-2
          focus:romg-blue-400
          "
          />
          <button
            type="submit"
            name={"longitude"}
            className="w-full
             bg-blue-500
              text-white font-semibold 
              rounded-md hover:bg-blue-600 py-3"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;
