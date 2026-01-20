import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative w-full bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between py-16 lg:py-24 gap-12">
          
          {/* Left Side: Content */}
          <div className="z-10 w-full lg:w-1/2 space-y-6">
            <div className="backdrop-blur-sm p-6 md:p-8 rounded-lg">
              <h2 className="text-3xl md:text-4xl font-bold text-[#f58b10] uppercase leading-tight">
                "It's impossible to explain creativity. It's like asking a bird, 'How do you fly?' You just do."
              </h2>
              
              <p className="mt-6 text-gray-700 text-lg leading-relaxed max-w-md font-medium">
                A Google Partnered Digital Design Agency With Multiple Brands Since 2010 
                Specialized In Logo, Websites, Applications, And Digital Marketing.
              </p>
            </div>
          </div>

          {/* Right Side: Image and SVG Design */}
          <div className="relative w-full lg:w-1/2 flex justify-center items-center">
            {/* Background SVG Decorative Shape */}
            <div className="absolute w-[120%] h-[120%] -z-10 opacity-20 animate-pulse">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path fill="#f58b10" d="M44.7,-76.4C58.1,-69.2,70.3,-58.5,78.4,-45.3C86.5,-32.1,90.5,-16,88.9,-0.9C87.3,14.2,80.1,28.4,70.9,40.7C61.7,53,50.6,63.4,37.6,71.1C24.6,78.7,9.7,83.7,-5.2,86.7C-20.1,89.7,-35,90.7,-48.5,85.2C-62,79.7,-74.1,67.7,-81.2,53.6C-88.3,39.5,-90.4,23.3,-89.1,7.5C-87.8,-8.3,-83.1,-23.7,-74.9,-37.2C-66.7,-50.7,-55,-62.3,-41.6,-69.5C-28.2,-76.7,-14.1,-79.5,0.5,-80.4C15.1,-81.3,31.3,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
              </svg>
            </div>

            {/* Image Container with Custom Border Style */}
            <div className="relative w-full h-[400px] md:h-[500px] group">
              {/* Extra SVG Frame Layer */}
              <div className="absolute inset-0 border-2 border-[#f58b10] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] rotate-6 scale-105 group-hover:rotate-0 transition-transform duration-500"></div>
              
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
      {/* Bottom Banner Section with Background Image */}
<div className="relative w-full min-h-[250px] md:h-[300px] flex items-center justify-center overflow-hidden">
  
  {/* 1. Background Image */}
  <Image 
    src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop" // Apni image ka path yahan dalen
    alt="Banner Background"
    fill
    className="object-cover"
    priority
  />

  {/* 2. Black Overlay (Opacity aap adjust kar sakte hain) */}
  <div className="absolute inset-0 bg-black/60 z-10"></div>

  {/* 3. Text Content */}
  <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
    <h2 className="text-xl md:text-3xl font-bold text-[#f58b10] uppercase tracking-wide leading-snug drop-shadow-lg">
      We help businesses evolve combining creative intellect and client relationship 
      to craft a digital experience like none other!
    </h2>
  </div>
</div>
    </section>
  );
}