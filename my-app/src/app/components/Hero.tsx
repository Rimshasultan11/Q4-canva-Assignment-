const Hero = () => {
    return (
      <section className="flex flex-col items-center justify-center text-center min-h-screen px-4 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-extrabold text-white leading-tight mb-4">
          A new era <br /> of imagination
        </h1>
        <p className="text-lg md:text-xl text-white text-opacity-90 max-w-2xl mx-auto mb-8">
          Discover a whole new world of skills and tools
          <br />
          designed to put your imagination to work.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button className="bg-white text-gray-900 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition-colors w-full sm:w-auto">
            Start designing for free
          </button>
          <button className="bg-gray-900 bg-opacity-40 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-opacity-60 transition-colors w-full sm:w-auto">
            Explore our launches
          </button>
        </div>
      </section>
    );
  };
  
  export default Hero;
  