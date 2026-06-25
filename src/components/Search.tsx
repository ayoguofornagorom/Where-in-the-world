import React from "react";
import { IoMdSearch } from "react-icons/io";

interface SearchProps {
  searchText: string;
  onSearch: (value: string) => void;  // a function to call whenever the user types
}

const Search: React.FC<SearchProps> = ({ searchText, onSearch }) => {
  return (
    <div className="relative w-full md:w-96">
      <IoMdSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-gray-400" />

      <input
        type="text"
        value = {searchText}
        onInput = {(event) => { return onSearch(event.currentTarget.value)}} // whenever the user types, call onSearch with the new value
        placeholder="Search for a country..."
        className="w-full pl-14 pr-4 py-3 rounded-md shadow-md border-none outline-none bg-[#FFFFFF]  placeholder-gray-400 text-sm text-[#808080] dark:bg-[#2B3945] dark:text-[#FFFFFF] dark:placeholder:text-grey-300"
      />
    </div>
  );
};

export default Search;
