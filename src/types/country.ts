//Src/types/country.ts
// This file defines the "Shape" of data we get from the REST country API
// In Typescript, we use "interface" to describe what an oject looks like
// this helps us catch mistakes or errors- if we try to access a property that doesn't exist, typescript wull warn us BEFORE we even code.

// Describes the structure of country name
// export interface CountryName {
// name: string;
// nativeName: string;
// }

// Describes the structure of currency data from the API
// export interface Currency {
// currencies: [
// {
// code: string;
// name: string;
// symbol: string;
// },
// ];
// }

// Describes the full country object returned  by the API
export interface Country {
  name: string;
  nativeName: string;
  alpha3Code: string; // this is the 3 letter code for each country, eg. Nigeria's alpha3Code is NGA, United States' alpha3Code is USA. We will use this to find the names of border countries (eg. if Nigeria has a border country with code NGA, we can find the name of that border country by looking for the country with alpha3Code NGA and getting its name)
  flags: {
    svg: string;
    png: string;
  };

  population: number;
  region: string;
  subregion: string;
  capital?: string;
  topLevelDomain: [];
  currencies?: {
    code: string;
    name: string;
    symbol: string;
  }[];

  languages?: {
    name: string;
    nativeName: string;
  }[];

  borders?: string[];
}
