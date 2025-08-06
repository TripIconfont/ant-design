import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import FeaturedDestinations from './components/FeaturedDestinations';
import PopularTrips from './components/PopularTrips';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [searchData, setSearchData] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  const handleSearch = (data: typeof searchData) => {
    setSearchData(data);
    console.log('Search data:', data);
    // Here you would typically make an API call or navigate to search results
  };

  return (
    <div className="App">
      <Header />
      <Hero />
      <div className="relative -mt-8 z-10">
        <SearchForm onSearch={handleSearch} />
      </div>
      <main className="container mx-auto px-4 py-12">
        <FeaturedDestinations />
        <PopularTrips />
      </main>
      <Footer />
    </div>
  );
}

export default App;
