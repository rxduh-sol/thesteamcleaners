"use client";

import { MapPin, Phone, ShieldCheck, Star, Mail } from "lucide-react";

const FacebookIcon = ({ size, className }: { size?: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

export default function Home() {
  const reviews = [
    {
      name: "Sarah P.",
      text: "Fantastic clean and chemical treatment of the front and back patio, driveway and gutters... Everything put back in place after and such a professional job.",
      avatar: "https://i.pravatar.cc/150?u=Victoria"
    },
    {
      name: "Michael B.",
      text: "Wow. Im blown away with how great my carport looks. 5 star company for me. Highly recommend.",
      avatar: "https://i.pravatar.cc/150?u=Shardinay"
    },
    {
      name: "David L.",
      text: "The team did an amazing job on our decking and patio. Super professional at all stages, really impressive outfit.",
      avatar: "https://i.pravatar.cc/150?u=John"
    },
    {
      name: "Jessica W.",
      text: "Absolutely brilliant job done with professionalism. Came out after being let down by another company and now I am so glad that happens. Have found a gem.",
      avatar: "https://i.pravatar.cc/150?u=Emma"
    },
  ];

  const services = [
    {
      title: "Jet Washing",
      items: ["Driveways & Patios", "Conservatories", "Gutters & Carports", "Decking & Hard Surfaces"],
      img: "/images/jet_wash_action_1775782016371.png"
    },
    {
      title: "Steam & Sanitation",
      items: ["Biohazard safety & management", "Hypodermic needle collection", "Carpet & upholstery care", "Odour removal"],
      img: "/images/carpet_steam_1775782001308.png"
    }
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans selection:bg-[#a3e635] selection:text-[#064e3b]">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-4 md:px-6 py-5 max-w-lg md:max-w-5xl mx-auto">
        <a href="/" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#052e16] rounded flex items-center justify-center font-bold text-[#a3e635] text-xl">
            SCE
          </div>
          <span className="font-extrabold text-[#052e16] text-xl hidden sm:block leading-tight">
            The Steam Cleaning<br/>Experts
          </span>
        </a>
        <a 
          href="tel:01234567890"
          className="bg-[#052e16] text-white px-5 py-3 rounded-full text-sm font-bold tracking-wide hover:bg-[#064e3b] transition"
        >
          Call Now
        </a>
      </nav>

      <div className="px-4 max-w-lg md:max-w-5xl mx-auto space-y-4">
        {/* Flat Hero Section */}
        <div className="bg-[#f8fafc] rounded-[32px] p-8 md:p-12 border border-black/[0.04]">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-[#052e16] px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Star size={14} className="fill-[#052e16]" /> Trusted in Essex
              </div>
              <h1 className="text-[40px] md:text-5xl font-extrabold leading-[1.05] tracking-tight text-[#052e16]">
                Powerfully clean. <br />Professionally done.
              </h1>
              <p className="text-gray-600 text-[16px] md:text-lg max-w-md font-medium leading-relaxed">
                Expert exterior hard surface and interior carpet steam cleaning. Non-toxic, child-safe, and pet-safe cleaning methods.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a 
                  href="tel:01234567890"
                  className="flex items-center justify-center gap-3 bg-[#a3e635] text-[#052e16] p-4 rounded-[20px] font-bold text-lg hover:bg-[#bef264] transition"
                >
                  <Phone size={20} className="fill-current" />
                  01234 567890
                </a>
              </div>
            </div>

            <div className="flex-1 w-full aspect-[4/3] rounded-[24px] overflow-hidden bg-gray-200">
               <img 
                 src="/images/hero_exterior_1775781987982.png"
                 alt="Residential Pressure Washing"
                 className="w-full h-full object-cover"
               />
            </div>
          </div>
        </div>

        {/* Thick Trust Banners */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="col-span-2 bg-[#052e16] rounded-[24px] p-6 lg:p-8 flex flex-col justify-between overflow-hidden relative">
            <div className="absolute right-[-20px] bottom-[-20px] opacity-20 w-32 h-32 bg-[#a3e635] blur-3xl rounded-full"></div>
            <img src="/usable%20pictures/checkatade%20logo%20with%205%20stars.png" alt="Checkatrade 5 Stars" className="h-14 md:h-20 object-contain object-left mb-6 relative z-10" />
            <div className="relative z-10">
              <div className="text-3xl font-bold tracking-tight text-white">100% Recommended</div>
              <div className="text-base font-medium text-[#a3e635] mt-1">57 Verified Reviews</div>
            </div>
          </div>
          <div className="bg-[#f8fafc] border border-black/5 rounded-[24px] p-6 flex flex-col justify-center items-center text-center">
            <img src="/usable%20pictures/Ultima%20cleaning%20logo.png" alt="Ultima Cleaning" className="h-20 object-contain mix-blend-multiply mb-3" />
            <div className="text-xl font-extrabold tracking-tight text-[#052e16] leading-none">Trusted Partner</div>
          </div>
          <div className="bg-yellow-400 rounded-[24px] p-6 flex flex-col justify-center items-center text-center">
             <div className="font-black text-5xl text-[#052e16] mb-2 tracking-tighter">CPD</div>
             <div className="text-[16px] font-bold tracking-tight text-[#052e16] leading-tight">Certified Biohazard</div>
          </div>
        </div>

        {/* Services Header */}
        <div className="pt-12 pb-4">
          <div className="inline-flex items-center gap-2 border-2 border-[#052e16] rounded-full px-4 py-1.5 text-sm font-bold tracking-wide uppercase text-[#052e16] mb-4">
            <span className="text-lg leading-none text-[#a3e635]">✦</span> Our Services
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#052e16]">
            Deep Cleaning Essentials
          </h2>
        </div>

        {/* Services Block */}
        <div className="grid md:grid-cols-2 gap-4">
          {services.map((service, idx) => (
            <div key={idx} className="bg-[#052e16] rounded-[32px] overflow-hidden flex flex-col justify-between p-2">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-[#a3e635] text-3xl font-extrabold tracking-tight mb-6">
                  {service.title}
                </h3>
                <ul className="space-y-4">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex flex-col border-l-2 border-yellow-400 pl-4">
                      <span className="text-white font-bold leading-tight tracking-tight">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full h-56 md:h-72 rounded-[24px] overflow-hidden relative mt-4">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>

        {/* Review Highlights */}
        <div className="pt-12 pb-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#052e16] mb-6">Real Customer Results</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {reviews.map((rev, i) => (
              <div key={i} className="bg-[#f8fafc] border border-black/5 p-6 rounded-[24px] flex flex-col justify-between h-full">
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, star) => (
                      <Star key={star} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-[#052e16] font-medium text-[16px] leading-relaxed mb-8 italic">
                    "{rev.text}"
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={rev.avatar} alt={rev.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                  <div className="font-extrabold text-gray-900 text-lg uppercase tracking-wide">{rev.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location & Contact Section */}
        <div className="pt-10 pb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#052e16] mb-6">Contact & Location</h2>
          <div className="bg-[#f8fafc] rounded-[32px] p-2 border border-black/5 grid md:grid-cols-2 gap-2">
            
            {/* Contact Form */}
            <div className="bg-white rounded-[28px] p-6 lg:p-10 shadow-sm">
              <h3 className="text-2xl font-extrabold text-[#052e16] mb-6">Send us a message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Your Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#a3e635] text-gray-900 font-medium" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Service Required</label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#a3e635] text-gray-900 font-medium">
                    <option>Jet Washing</option>
                    <option>Carpet Cleaning</option>
                    <option>Biohazard Management</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Message</label>
                  <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#a3e635] text-gray-900 font-medium resize-none" placeholder="How can we help?"></textarea>
                </div>
                <button className="w-full bg-[#052e16] text-[#a3e635] font-bold text-lg py-4 rounded-xl hover:bg-[#064e3b] transition">
                  Request Quote
                </button>
              </form>
            </div>

            {/* Google Map */}
            <div className="rounded-[28px] overflow-hidden min-h-[300px] h-full shadow-sm bg-gray-100">
              <iframe 
                src="https://maps.google.com/maps?q=Colchester&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                className="min-h-[400px]"
              ></iframe>
            </div>
          </div>
        </div>

      </div>

      {/* Main Footer */}
      <footer className="bg-[#052e16] text-white pt-16 pb-8 mt-12 rounded-t-[40px] px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between gap-12">
          
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl w-fit">
              <div className="w-12 h-12 bg-white rounded flex items-center justify-center font-bold text-[#052e16] text-xl">
                SCE
              </div>
              <span className="font-extrabold text-white text-xl leading-tight">
                The Steam Cleaning<br/>Experts
              </span>
            </div>
            <p className="text-gray-300 font-medium max-w-sm">
              Your trusted partner for specialized cleaning, biohazard safety, and jet washing across the region.
            </p>
          </div>

          <div className="flex-1 space-y-6">
            <h4 className="text-yellow-400 font-bold text-xl tracking-tight">Contact Information</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="text-[#a3e635] shrink-0 mt-1" size={20} />
                <span className="font-medium text-gray-200">
                  123 High Street<br />Colchester, United Kingdom
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-[#a3e635] shrink-0" size={20} />
                <a href="mailto:hello@steamcleaningexperts.com" className="font-medium text-gray-200 hover:text-white">
                  hello@steamcleaningexperts.com
                </a>
              </li>
              <li className="flex items-center gap-4">
                <FacebookIcon className="text-[#a3e635] shrink-0" size={20} />
                <a href="https://facebook.com" className="font-medium text-gray-200 hover:text-white">
                  Steam Cleaning Experts FB
                </a>
              </li>
            </ul>
          </div>

          <div className="flex-1 space-y-6">
            <h4 className="text-yellow-400 font-bold text-xl tracking-tight">Credentials</h4>
            <div className="flex flex-col gap-4">
              <div className="bg-white/10 p-3 rounded-xl flex items-center gap-4">
                <img src="/usable%20pictures/checkatade%20logo%20with%205%20stars.png" alt="Checkatrade" className="h-10 object-contain shrink-0" />
                <span className="text-sm font-bold text-white">Checkatrade Approved</span>
              </div>
              <div className="bg-white/10 p-3 rounded-xl flex items-center gap-4">
                <img src="/usable%20pictures/Ultima%20cleaning%20logo.png" alt="Ultima" className="h-10 object-contain invert brightness-0" />
                <span className="text-sm font-bold text-white">Ultima Trusted</span>
              </div>
            </div>
          </div>

        </div>

        <div className="max-w-4xl mx-auto border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-gray-400">
            &copy; {new Date().getFullYear()} The Steam Cleaning Experts. All rights reserved.
          </p>
          <div className="text-xs font-bold text-white/50 tracking-widest uppercase">
            Designed by Novark
          </div>
        </div>
      </footer>
    </main>
  );
}
