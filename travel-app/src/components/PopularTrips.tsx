import React from 'react';
import { Star, Clock, Users, ArrowRight } from 'lucide-react';
import { trips } from '../data/mockData';

const PopularTrips: React.FC = () => {
  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Popular Trips
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Join thousands of travelers on these carefully crafted adventures that promise memories to last a lifetime.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-8">
        {trips.map((trip) => (
          <div
            key={trip.id}
            className="group bg-white rounded-xl shadow-soft overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={trip.image}
                alt={trip.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                {trip.duration} Days
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-3">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{trip.title}</h3>
                <p className="text-gray-600 flex items-center">
                  <span>{trip.destination}</span>
                </p>
              </div>

              <p className="text-gray-700 mb-4 line-clamp-2">{trip.description}</p>

              {/* Trip Stats */}
              <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{trip.duration} days</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span>{trip.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{trip.reviewCount} reviews</span>
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Highlights:</h4>
                <div className="flex flex-wrap gap-2">
                  {trip.highlights.slice(0, 3).map((highlight, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                    >
                      {highlight}
                    </span>
                  ))}
                  {trip.highlights.length > 3 && (
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      +{trip.highlights.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Price and CTA */}
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-primary-600">
                  ${trip.price}
                  <span className="text-sm font-normal text-gray-500">/person</span>
                </div>
                <button className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 font-medium transition-colors">
                  <span>Book Now</span>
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
          View All Trips
        </button>
      </div>
    </section>
  );
};

export default PopularTrips;