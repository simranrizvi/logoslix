import { Pencil, Users, Star, Handshake, ClipboardCheck, MousePointerClick } from 'lucide-react';

export default function PhilosophySection() {
  const cards = [
    {
      icon: <Star className="w-12 h-12 text-[#f58b10]" />,
      title: "OVER A DECADE IN THE INDUSTRY IT'S BEEN OVER A DECAD",
      desc: "It's been over a decade since we have been inducing success with enticing solutions for our clients, with innovation. Dominating the industry with multiple brands and platforms.",
      position: "lg:-mt-10" // Pehla card thoda upar
    },
    {
      icon: <Handshake className="w-12 h-12 text-[#f58b10]" />,
      title: "EVER GROWING SATISFIED CLIENTELE",
      desc: "Our delighted customers are more than satisfied with our vision of setting their business on the rout to success. Our ever growing satisfied clientele is a testament to our dedication",
      position: "lg:mt-12" // Dusra card niche
    },
    {
      icon: <ClipboardCheck className="w-12 h-12 text-[#f58b10]" />,
      title: "OVER 5000 PROJECTS AND COUNTING",
      desc: "We have served a diverse clientele, with numerous projects successfully initiated, and delivered surpassing all counterparts.",
      position: "lg:-mt-12" // Tisra card phir upar
    },
    {
      icon: <MousePointerClick className="w-12 h-12 text-[#f58b10]" />,
      title: "CUSTOM BUSINESS SOLUTIONS",
      desc: "Working aggressively and directly with our clients within the philosophy of our company, we serve each business with customized solutions and provide a wide range of services with our expertise accordingly.",
      position: "lg:mt-12" // Chotha card niche
    }
  ];

  return (
    <section className="bg-gray-200 py-28 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
        
        {/* Left Content Side */}
        <div className="lg:w-2/5 text-gray-700 p-8 -mt-50">
          <h4 className="text-sm font-bold uppercase tracking-widest mb-2">About Us</h4>
          <h2 className="text-4xl font-black uppercase mb-6">Our Philosophy</h2>
          <p className="text-sm leading-relaxed mb-10 opacity-90">
            We take plenty of time to understand our client's brand, their project, and their target audience before making any suggestion or providing digital solutions. We conceive an idea that ensures a win-win strategy focusing in the right direction. We craft interactive designs to capture your clientele as effectively as possible.
          </p>

          <div className="grid grid-cols-2 gap-8">
            <div className="flex items-center gap-3">
              <Pencil className="w-10 h-10" />
              <div>
                <p className="text-2xl font-bold">450+</p>
                <p className="text-xs uppercase">happy clients</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-10 h-10" />
              <div>
                <p className="text-2xl font-bold">500+</p>
                <p className="text-xs uppercase">projects delivered</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Cards Grid with Staggered layout */}
        <div className="lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 lg:gap-y-0">
          {cards.map((card, index) => (
            <div 
              key={index} 
              className={`relative bg-white py-8 px-3 text-center shadow-lg hover:shadow-xl flex flex-col items-center justify-center group h-fit ${card.position}`}
            >
              {/* Blue Offset Shadow Layer */}
              <div className="absolute -bottom-3 -left-3 w-full h-full bg-sky-500 -z-10 transition-transform group-hover:translate-x-1 group-hover:translate-y-1"></div>
              
              <div className="mb-4">{card.icon}</div>
              <h3 className="text-[#f58b10] font-bold text-sm uppercase mb-4 tracking-tighter leading-tight">
                {card.title}
              </h3>
              <p className="text-gray-600 text-[11px] leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}