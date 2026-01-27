import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative w-full bg-gray-100 py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between py-12 lg:py-24 gap-8 lg:gap-12">
          
          {/* Left Side: Content */}
          <div className="z-10 w-full lg:w-1/2 space-y-4 md:space-y-6">
            <div className="backdrop-blur-sm p-4 md:p-8 rounded-lg">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary uppercase leading-tight font-heading">
                "Creativity doesn't need words. It needs space to fly."
              </h2>
              
              <p className="mt-4 md:mt-6 text-gray-700 text-base sm:text-lg leading-relaxed max-w-full md:max-w-md font-medium font-sans">
                <span className='font-bold text-gray-900'>LOGOSLIXSOLUTION IS A DIGITAL AGENCY SPECIALIZED IN LOGO, WEBSITE AND MUCH MORE. </span>
                We don't just build digital experiences we elevate brands through creative intelligence and lasting client partnerships.
              </p>
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="relative w-full lg:w-1/2 flex justify-center items-center">
            {/* Background SVG */}
            <div className="absolute w-full h-full -z-10 opacity-15 animate-pulse">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path fill="#f58b10" d="M44.7,-76.4C58.1,-69.2,70.3,-58.5,78.4,-45.3C86.5,-32.1,90.5,-16,88.9,-0.9C87.3,14.2,80.1,28.4,70.9,40.7C61.7,53,50.6,63.4,37.6,71.1C24.6,78.7,9.7,83.7,-5.2,86.7C-20.1,89.7,-35,90.7,-48.5,85.2C-62,79.7,-74.1,67.7,-81.2,53.6C-88.3,39.5,-90.4,23.3,-89.1,7.5C-87.8,-8.3,-83.1,-23.7,-74.9,-37.2C-66.7,-50.7,-55,-62.3,-41.6,-69.5C-28.2,-76.7,-14.1,-79.5,0.5,-80.4C15.1,-81.3,31.3,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
              </svg>
            </div>

            {/* Image Container */}
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md h-[200px] sm:h-[250px] md:h-[400px] group">
              <div className="absolute inset-0 border-2 border-primary rounded-[60%_40%_30%_70%/60%_30%_70%_40%] rotate-6 scale-105 group-hover:rotate-0 transition-transform duration-500"></div>
              
              <div className="relative w-full h-full overflow-hidden rounded-[30%_70%_70%_30%/30%_30%_70%_70%] shadow-2xl transition-all duration-500 group-hover:rounded-2xl">
                <Image 
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop" 
                  alt="Creativity pencils"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Banner Section */}
      <div className="relative w-full min-h-[200px] sm:min-h-[250px] md:min-h-[300px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop" 
          alt="Banner Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <h2 className="text-lg sm:text-xl md:text-3xl font-bold text-primary uppercase tracking-wide leading-snug drop-shadow-lg font-heading">
            We help businesses evolve combining creative intellect and client relationship 
            to craft a digital experience like none other!
          </h2>
        </div>
      </div>
    </section>
  );
}
