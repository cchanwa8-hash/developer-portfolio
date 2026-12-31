import { useState, useEffect } from 'react'
import countriesData from 'world-countries'
import './App.css'


function App() {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [loading, setLoading] = useState(true)

const formattedCountries = countriesData.map(country => ({
  name: { common: country.name.common },
  flags: {
    png: `https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png`
  },
  capital: country.capital || [],
  region: country.region,
  population: country.population,
  languages: country.languages,
  currencies: country.currencies,
  cca3: country.cca3
}))

useEffect(() => {
  console.log('first country:', formattedCountries[0])

  setCountries(formattedCountries.sort((a, b) =>
    a.name.common.localeCompare(b.name.common)
  ))
  setLoading(false)
}, [])

  const filteredCountries = countries.filter(country => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesRegion =
      region === 'All' || country.region === region

    return matchesSearch && matchesRegion
  })

  return (
    <div className="explorer">
      <header className="header">
        <p className="eyebrow">DISCOVER THE WORLD</p>
        <h1>Country<span>Explorer.</span></h1>
        <p>Explore countries, cultures and information around the globe.</p>
      </header>

      <main className="container">
        <div className="controls">
          <input
            type="text"
            placeholder="Search for a country..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={region}
            onChange={e => setRegion(e.target.value)}
          >
            <option value="All">All Regions</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
          </select>
        </div>

        {selectedCountry ? (
          <div className="detail">
            <button onClick={() => setSelectedCountry(null)}>
              ← Back to countries
            </button>

            <img
              src={selectedCountry.flags.png}
              alt={selectedCountry.name.common}
            />

            <h2>{selectedCountry.name.common}</h2>
            <p><strong>Capital:</strong> {selectedCountry.capital?.join(', ') || 'N/A'}</p>
            <p><strong>Region:</strong> {selectedCountry.region}</p>
            <p><strong>Population:</strong> {selectedCountry.population?.toLocaleString() || 'N/A'}</p>
            <p><strong>Languages:</strong> {Object.values(selectedCountry.languages || {}).join(', ') || 'N/A'}</p>
            <p><strong>Currency:</strong> {Object.values(selectedCountry.currencies || {}).map(c => c.name).join(', ') || 'N/A'}</p>
          </div>
        ) : loading ? (
          <p className="status">Loading countries...</p>
        ) : (
          <>
            <p className="count">
              Showing {filteredCountries.length} countries
            </p>

            <div className="country-grid">
              {filteredCountries.map(country => (
                <article
                  className="country-card"
                  key={country.cca3}
                  onClick={() => setSelectedCountry(country)}
                >
                  <img src={country.flags.png} alt={country.name.common} />

                  <div className="country-info">
                    <h3>{country.name.common}</h3>
                    <p>Region: {country.region}</p>
                    <p>Capital: {country.capital?.[0] || 'N/A'}</p>
                    <p>Population: {country.population?.toLocaleString() || 'N/A'}</p>
                    <button>View Details →</button>
                  </div>
                </article>
              ))}
            </div>

            {filteredCountries.length === 0 && (
              <p className="status">
                No countries found. Try another search.
              </p>
            )}
          </>
        )}
      </main>

      <footer>Country Explorer · Built with React</footer>
    </div>
  )
}

export default App