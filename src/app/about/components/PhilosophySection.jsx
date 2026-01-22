import { Pencil, Users, Star, Handshake, ClipboardCheck, MousePointerClick } from 'lucide-react';

export default function PhilosophySection() {
  const cards = [
    {
      icon: <Star className="w-12 h-12 text-[#f58b10]" />,
      title: "OVER A DECADE IN THE INDUSTRY",
      desc: "It's been over a decade since we have been inducing success with enticing solutions for our clients, with innovation. Dominating the industry with multiple brands and platforms.",
      position: "lg:-mt-10"
    },
    {
      icon: <Handshake className="w-12 h-12 text-[#f58b10]" />,
      title: "EVER GROWING SATISFIED CLIENTELE",
      desc: "Our delighted customers are more than satisfied with our vision of setting their business on the route to success. Our ever growing satisfied clientele is a testament to our dedication",
      position: "lg:mt-12"
    },
    {
      icon: <ClipboardCheck className="w-12 h-12 text-[#f58b10]" />,
      title: "OVER 5000 PROJECTS AND COUNTING",
      desc: "We have served a diverse clientele, with numerous projects successfully initiated and delivered, surpassing all counterparts.",
      position: "lg:-mt-12"
    },
    {
      icon: <MousePointerClick className="w-12 h-12 text-[#f58b10]" />,
      title: "CUSTOM BUSINESS SOLUTIONS",
      desc: "Working directly with our clients within our philosophy, we provide custom solutions and a wide range of services with our expertise.",
      position: "lg:mt-12"
    }
  ];

  return (
    <section className="bg-gray-200 py-20 sm:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-start">
        
        {/* Left Content Side */}
        <div className="lg:w-2/5 text-gray-700 space-y-6">
          <h4 className="text-xs sm:text-sm font-bold uppercase tracking-widest">About Us</h4>
          <h2 className="text-3xl sm:text-4xl md:text-4xl font-black uppercase leading-snug">Our Philosophy</h2>
          <p className="text-sm sm:text-base leading-relaxed opacity-90">
            We take time to understand our client's brand, their project, and target audience before providing solutions. We craft interactive designs to capture your clientele effectively.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-6">
            <div className="flex items-center gap-3">
              <Pencil className="w-10 h-10" />
              <div>
                <p className="text-xl sm:text-2xl font-bold">450+</p>
                <p className="text-[10px] sm:text-xs uppercase">happy clients</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-10 h-10" />
              <div>
                <p className="text-xl sm:text-2xl font-bold">500+</p>
                <p className="text-[10px] sm:text-xs uppercase">projects delivered</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Cards Grid */}
        <div className="lg:w-3/5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 lg:gap-x-10 lg:gap-y-0">
          {cards.map((card, index) => (
            <div 
              key={index} 
              className={`relative bg-white py-6 sm:py-8 px-4 text-center shadow-lg hover:shadow-xl flex flex-col items-center justify-center group h-fit ${card.position}`}
            >
              {/* Blue Offset Shadow Layer */}
              <div className="absolute -bottom-2 -left-2 w-full h-full bg-sky-500 -z-10 transition-transform group-hover:translate-x-1 group-hover:translate-y-1"></div>
              
              <div className="mb-3 sm:mb-4">{card.icon}</div>
              <h3 className="text-[#f58b10] font-bold text-sm sm:text-[13px] uppercase mb-3 sm:mb-4 tracking-tight leading-snug">
                {card.title}
              </h3>
              <p className="text-gray-600 text-[10px] sm:text-[11px] leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
