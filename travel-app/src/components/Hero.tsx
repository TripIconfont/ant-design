import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-96 md:h-[500px] bg-gradient-to-r from-primary-600 to-primary-800 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)'
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="text-center text-white max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Discover Your Next
            <span className="block text-yellow-300">Adventure</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Explore breathtaking destinations, create unforgettable memories, and embark on the journey of a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              Start Exploring
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-primary-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200">
              Watch Video
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-50 to-transparent" />
    </section>
  );
};

export default Hero;