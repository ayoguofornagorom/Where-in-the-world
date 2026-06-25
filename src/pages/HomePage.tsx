import React, { useState } from "react";
import Search from "../components/Search";
import DropDown from "../components/Dropdown";
import CountryCard from "../components/CountryCard";
import countriesData from "../data.json";
import type { Country } from "../types/country";

const HomePagess: React.FC = () => {
  const [allCountries, setAllcountries] = useState<Country[]>(
    countriesData as unknown as Country[],
  );

  console.log(allCountries);

  // FILTERING LOGIC
  // searchText holds whatever the user has typed in the search input
  const [searchText, setSearchText] = useState<string>("");

  // selectedRegion holds the region chosen from the dropdown
  const [selectedRegion, setSelectedRegion] = useState<string>("");

  //  check if the country name includes the search
  const filteredCountries = allCountries.filter((filtered) => {
    const filteredBySearch = filtered.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    // only show countries that pass both checks
    const filteredByRegion = selectedRegion
      ? filtered.region === selectedRegion
      : true;

    return filteredBySearch && filteredByRegion;
  });

  return (
    <div className="min-h-screen bg-[#FCFCFC] dark:bg-[#202C37]">
      {/* search and dropdown bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 px-6 md:px-16 py-8 bg-[#FCFCFC] max-w-360 mx-auto dark:bg-[#202C37]">
        {/* drill search Text and the setter function down to search.tsx component */}
        <Search searchText={searchText} onSearch={setSearchText} />

        {/* drill selecteedRegion and setter function down to dropdown.jsx component */}
        <DropDown
          selectedRegion={selectedRegion}
          onRegionSelected={setSelectedRegion}
        />
      </div>

      {/* Display either allCountries, filterbysearch or filterbyregion based on condition */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 px-6 md:px-16 py-8 gap-10 mx-auto max-w-360 dark:bg-[#202C37]">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((eachCountry) => {
            return <CountryCard eachCountry={eachCountry} />;
          })
        ) : (
          <p className="col-span-4 text-center text-[#111517] text-sm mt-10">
            No Countries found
          </p>
        )}
      </div>
    </div>
  );
};

export default HomePagess;