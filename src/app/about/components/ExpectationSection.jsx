import Image from 'next/image';

export default function ExpectationSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20">

          {/* Left Side: Image with Decorative Shape */}
          <div className="relative w-full lg:w-1/2 flex justify-center">
            {/* Background Blue Decorative Shape (hidden on small screens) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] sm:w-[85%] md:w-[90%] h-[80%] sm:h-[85%] md:h-[90%] bg-[#f58b10] rounded-[40px] rotate-[-5deg] -z-10 opacity-10 hidden md:block"></div>
            
            {/* Blue Border Shape */}
            <div className="relative z-10 w-[250px] h-[300px] sm:w-[350px] sm:h-[400px] md:w-[450px] md:h-[500px]">
              <div className="absolute inset-0 border-[12px] sm:border-[15px] border-[#f58b10] rounded-[50px] sm:rounded-[60px] rounded-tl-[120px] sm:rounded-tl-[150px] rounded-br-[120px] sm:rounded-br-[150px]"></div>
              
              {/* Actual Image */}
              <div className="absolute inset-3 sm:inset-4 overflow-hidden rounded-[40px] sm:rounded-[45px] rounded-tl-[120px] sm:rounded-tl-[135px] rounded-br-[120px] sm:rounded-br-[135px]">
                <Image 
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop"
                  alt="Woman presenting data on laptop"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="w-full lg:w-1/2 space-y-4 sm:space-y-6 md:space-y-6">
            <h4 className="text-[#f58b10] font-bold text-lg sm:text-xl md:text-2xl uppercase tracking-tight">
              What to Expect?
            </h4>
            
            <h2 className="text-gray-900 text-xl sm:text-2xl md:text-2xl font-bold uppercase leading-snug max-w-full md:max-w-lg">
              Constructive Communication, Trust, Intelligent Thinking, Hard Work, with a Dash of Fun!
            </h2>

            <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed">
              <p>
                We believe in the personalized process, customizing specific designs that motivate your 
                target audience to build a relationship with you. We believe in maintaining brilliance 
                throughout our process.
              </p>
              
              <p>
                We offer trust, transparency in our communication and hard work combined with creativity 
                and thought. We believe in teamwork and therefore work as a team of developers, designers 
                and clients. We share, exchange ideas, learn and create a masterpiece. Our team strives 
                to achieve quality, serve in a timely manner and exceed the expectations of our clients!
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
