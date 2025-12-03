import { useState, useEffect } from "react";
import CountryCard from "./CountryCard";

export default function CountriesPage() {
  const [countries, setCountries] = useState([]);
  const [selectedCapital, setSelectedCapital] = useState("");

  function fakeFetchCountries() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: "Japan", capital: "Tokyo" },
        { name: "Brazil", capital: "Brasília" },
        { name: "South Korea", capital: "Seoul" },
        { name: "France", capital: "Paris" },
      ]);
    }, 700);
  });
}

useEffect(()=> {
    const fetchData = async () => {
        try{
            //const res = await fetch(fakeFetchCountries());
            const data = await fakeFetchCountries();
            setCountries(data);
        }catch(error){
            console.log("Error", error)
        }
    }
    fetchData();

},[])


  const filtered = selectedCapital
    ? countries.filter((c) => c.capital === selectedCapital)
    : countries;

  return (
    <>
      <select
        value={selectedCapital}
        onChange={(e) => setSelectedCapital(e.target.value)}
      >
        <option value="">All Capitals</option>

        {countries.map((c) => (
          <option key={c.name} value={c.capital}>
            {c.capital}
          </option>
        ))}
      </select>

      {filtered.map((c) => (
        <CountryCard key={c.name} name={c.name} capital={c.capital} />
      ))}
    </>
  );
}
