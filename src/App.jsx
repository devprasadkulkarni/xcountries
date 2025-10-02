import React, { useEffect, useState } from "react";

const App = () => {
    const [countries, setCountries] = useState([]);

    async function fetchDataFromApi() {
        try {
            const response = await fetch(
                "https://xcountries-backend.labs.crio.do/all"
            );

            if (!response.ok) {
                throw new Error(`HTTP Error! Status: ${response.status}`);
            }
            const data = await response.json();
            setCountries(data);
            console.log(`API Data:`, data);
        } catch (error) {
            console.error(`Error fetching data:`, error);
        }
    }

    useEffect(() => {
        fetchDataFromApi();
    }, []);

    return (
        <div
            className="justify-center gap-4 my-4 mx-4 grid grid-cols-12
        "
        >
            {countries.map((country) => {
                return (
                    <div
                        key={country.name}
                        className="border max-w-32 rounded-md"
                    >
                        <img
                            className="h-30 w-30 p-4"
                            src={country.flag}
                            alt={country.name}
                        />
                        <p className="text-center">{country.name}</p>
                    </div>
                );
            })}
        </div>
    );
};

export default App;
