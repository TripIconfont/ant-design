import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { destinations } from '../data/mockData';

const FeaturedDestinations: React.FC = () => {
  const featuredDestinations = destinations.filter(dest => dest.featured);

  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Featured Destinations
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover the world's most breathtaking destinations, carefully curated for unforgettable experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {featuredDestinations.map((destination) => (
          <div
            key={destination.id}
            className="group bg-white rounded-xl shadow-soft overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-gray-900">{destination.rating}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-3">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{destination.name}</h3>
                <p className="text-gray-600">{destination.country}</p>
              </div>
              
              <p className="text-gray-700 mb-4 line-clamp-2">{destination.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-primary-600">
                  ${destination.price}
                  <span className="text-sm font-normal text-gray-500">/night</span>
                </div>
                <button className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 font-medium transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <button className="btn-primary">
          View All Destinations
        </button>
      </div>
    </section>
  );
};

export default FeaturedDestinations;