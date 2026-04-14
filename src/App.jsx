import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Clock, MapPin, Phone, ArrowUpRight, Star, ShoppingBag, Leaf, Flame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- A. NAVBAR ---
const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        onUpdate: (self) => {
          if (self.direction === 1) {
            gsap.to(navRef.current, { backgroundColor: 'rgba(250, 248, 245, 0.9)', backdropFilter: 'blur(16px)', border: '1px solid rgba(13, 13, 18, 0.1)', color: '#0D0D12', duration: 0.3 });
          } else if (self.progress === 0) {
            gsap.to(navRef.current, { backgroundColor: 'transparent', backdropFilter: 'blur(0px)', border: '1px solid transparent', color: '#FAF8F5', duration: 0.3 });
          }
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav ref={navRef} className="px-6 py-4 rounded-[2rem] flex items-center justify-between w-full max-w-6xl transition-colors duration-300 text-background">
        <div className="font-calligraphy text-2xl tracking-wide flex items-center gap-2">
          <span className="text-chineseRed text-3xl">喜客</span> 
          <span>Lucky Express</span>
        </div>
        <div className="hidden md:flex gap-8 font-sans font-medium text-sm">
          <a href="#menu" className="link-lift">Menu</a>
          <a href="#testimonials" className="link-lift">Reviews</a>
          <a href="#location" className="link-lift">Location</a>
        </div>
        <div className="flex gap-4">
            <button onClick={() => document.getElementById('menu').scrollIntoView()} className="hidden sm:flex btn-magnetic bg-accent text-primary px-5 py-2 rounded-full font-bold text-sm hover:bg-gold overflow-hidden items-center gap-2 transition-colors">
                View Menu <ShoppingBag size={16}/>
            </button>
        </div>
      </nav>
    </div>
  );
};

// --- B. HERO SECTION ---
const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-el', {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.2
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[100dvh] w-full overflow-hidden bg-primary flex flex-col justify-end">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=2000" 
          alt="Traditional Chinese cuisine" 
          className="w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
      </div>
      
      <div className="relative z-10 px-6 md:px-16 pb-24 max-w-7xl">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl md:text-5xl font-sans font-bold text-background tracking-wide hero-el uppercase mb-[-1rem] md:mb-[-1.5rem] z-10 opacity-80">
            AUTHENTIC FLAVORS MEET
          </h1>
          <h2 className="text-7xl md:text-[10rem] font-serif text-gold leading-none hero-el relative z-0 pr-10">
            Generous Portions.
          </h2>
        </div>
        
        <div className="mt-12 flex flex-col xl:flex-row gap-6 items-start xl:items-center hero-el justify-between pr-4">
          <div className="flex gap-4">
              <button onClick={() => document.getElementById('menu').scrollIntoView()} className="btn-magnetic bg-chineseRed text-background px-8 py-4 rounded-[2rem] font-bold text-lg flex items-center gap-3 w-fit">
                View Full Menu <ChevronRight size={20} />
              </button>
          </div>
          <div className="flex flex-wrap gap-4 text-background/80 font-sans font-medium text-sm">
             <a href="https://doordash.com/store/lucky-express-bloomington-884009/?utm_campaign=gpa&rwg_token=AFd1xnGSzI1vD_sbLuJtGS6waJgZnKyNaBJqexP_PxDjMIEvZLP6BiTuf6M16T-_0mNoPte3p-v9g5difxzwInLzzLWNVsS09w%3D%3D" target="_blank" rel="noreferrer" className="btn-magnetic bg-[#EB1700] px-6 py-3 rounded-full flex gap-3 items-center justify-center hover:bg-white hover:text-[#EB1700] text-white transition-colors group">
                <img src="https://cdn.simpleicons.org/doordash/white" className="w-5 h-5 group-hover:invert-[0.1] brightness-[100] group-hover:brightness-0 transition-all" alt="DoorDash"/>
                <span className="font-bold text-lg tracking-tight pt-[2px]">DoorDash</span>
             </a>
             <a href="https://www.grubhub.com/restaurant/lucky-express-307-e-3rd-st-bloomington/6670536?utm_source=google&utm_medium=organic&utm_campaign=place-action-link&delivery=true&rwg_token=AFd1xnEkhZQfjf9PB830NhoBiC2O9OcUQ3pmvizjGQAXYCeQRAsoSwp0v0KDn0_JTwhhCVnQ8OWwba2k1AIls00qAkgU_mUyaA%3D%3D" target="_blank" rel="noreferrer" className="btn-magnetic bg-[#FF8000] px-6 py-3 rounded-full flex gap-3 items-center justify-center hover:bg-white hover:text-[#FF8000] text-white transition-colors group">
                 <img src="https://cdn.simpleicons.org/grubhub/white" className="w-5 h-5 group-hover:invert-[0.1] brightness-[100] group-hover:brightness-0 transition-all" alt="Grubhub"/>
                 <span className="font-bold text-lg tracking-tight pt-[2px]">Grubhub</span>
             </a>
             <a href="https://www.ubereats.com/store/lucky-express/UnHDOsSJTVufhXrHcc-iSw?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas" target="_blank" rel="noreferrer" className="btn-magnetic bg-[#06C167] px-6 py-3 rounded-full flex gap-3 items-center justify-center hover:bg-white hover:text-[#06C167] text-white transition-colors group">
                  <img src="https://cdn.simpleicons.org/ubereats/white" className="w-5 h-5 group-hover:invert-[0.1] brightness-[100] group-hover:brightness-0 transition-all" alt="Uber Eats"/>
                  <span className="font-bold text-lg tracking-tight pt-[2px]">Uber Eats</span>
             </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- C. TESTIMONIALS SECTION ---
const Testimonials = () => {
    return (
        <section id="testimonials" className="py-32 px-6 md:px-16 bg-background">
             <div className="max-w-7xl mx-auto flex flex-col items-center">
                <div className="text-center mb-16">
                    <span className="font-calligraphy text-4xl text-chineseRed block mb-4">評價</span>
                    <h2 className="font-serif font-bold text-4xl md:text-5xl text-primary">Voices of Bloomington</h2>
                    <p className="font-sans text-dark/60 mt-4 max-w-lg mx-auto">Loved by the community. Consistently rated highly for our authentic flavors and generous portions.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Review 1 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-dark/5 flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
                        <div className="flex text-gold mb-6">
                            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                        </div>
                        <p className="font-sans text-lg text-primary leading-relaxed italic mb-8 flex-grow">
                            "Hole-in-the-wall gem with the best, most authentic Chinese food in Bloomington. Don't miss their authentic menu section."
                        </p>
                        <div className="mt-auto border-t border-dark/10 pt-4 font-sans font-bold text-dark flex justify-between items-center">
                            <span>Local Guide</span>
                            <span className="text-xs text-dark/40 uppercase">Google Reviews</span>
                        </div>
                    </div>

                    {/* Review 2 */}
                    <div className="bg-primary text-background rounded-[2rem] p-8 shadow-2xl flex flex-col transform hover:-translate-y-2 transition-transform duration-300 scale-105 relative z-10">
                        <div className="absolute top-4 right-4 text-chineseRed/20"><QuoteIcon /></div>
                        <div className="flex text-gold mb-6">
                            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                        </div>
                        <p className="font-serif text-xl text-background leading-relaxed mb-8 flex-grow">
                            "Generous portions, affordable prices, and incredibly friendly service every time. Our go-to spot near IU campus."
                        </p>
                        <div className="mt-auto border-t border-white/20 pt-4 font-sans font-bold text-background flex justify-between items-center">
                            <span>Verified Customer</span>
                            <span className="text-xs text-background/40 uppercase">Yelp</span>
                        </div>
                    </div>

                    {/* Review 3 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-dark/5 flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
                        <div className="flex text-gold mb-6">
                            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                        </div>
                        <p className="font-sans text-lg text-primary leading-relaxed italic mb-8 flex-grow">
                            "The authentic menu is phenomenal. Their Szechuan-style dishes are an absolute must-try! The spices are perfectly balanced."
                        </p>
                        <div className="mt-auto border-t border-dark/10 pt-4 font-sans font-bold text-dark flex justify-between items-center">
                            <span>Food Enthusiast</span>
                            <span className="text-xs text-dark/40 uppercase">Google Reviews</span>
                        </div>
                    </div>
                </div>
             </div>
        </section>
    )
}

const QuoteIcon = () => (
    <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.017 21L16.411 14.593H10.584V3H21.416V14.593L19.022 21H14.017ZM3.189 21L5.583 14.593H-0.244V3H10.588V14.593L8.194 21H3.189Z"/>
    </svg>
)

// --- D. FULL MENU SECTION ---
const FullMenu = () => {
    const categories = [
        { 
            title: "Appetizers & Soups", 
            items: [
                { name: "Egg Rolls (2)", price: "$3.50", desc: "Crispy fried rolls filled with vegetables and pork." },
                { name: "Crab Rangoon (6)", price: "$5.95", desc: "Cream cheese and crab meat folded in a crispy wonton wrapper." },
                { name: "Steamed Dumplings (6)", price: "$6.95", desc: "Pork dumplings steamed to perfection, served with soy-ginger dipping sauce." },
                { name: "Hot & Sour Soup", price: "$3.50", desc: "Traditional spicy and sour broth with tofu, bamboo shoots, and mushrooms.", spicy: true },
                { name: "Wonton Soup", price: "$3.50", desc: "Pork wontons in a savory clear chicken broth." }
            ]
        },
        { 
            title: "Szechuan Specialties", 
            items: [
                { name: "Mapo Tofu", price: "$12.95", desc: "Soft tofu and minced meat in a fiery, numbing Szechuan peppercorn sauce.", spicy: true },
                { name: "Szechuan Boiled Fish", price: "$16.95", desc: "Tender fish fillets poached in a spicy chili oil broth with Napa cabbage.", spicy: true },
                { name: "Kung Pao Chicken", price: "$13.95", desc: "Diced chicken stir-fried with peanuts, chili peppers, and vegetables.", spicy: true },
                { name: "Twice Cooked Pork", price: "$14.95", desc: "Sliced pork belly stir-fried with cabbage, leeks, and broad bean chili paste.", spicy: true }
            ]
        },
        { 
            title: "Chef's Classics", 
            items: [
                { name: "General Tso's Chicken", price: "$13.95", desc: "Crispy chicken chunks glazed in a sweet and spicy garlic sauce.", spicy: true },
                { name: "Sesame Chicken", price: "$13.95", desc: "Crispy fried chicken tossed in a sweet sesame sauce." },
                { name: "Mongolian Beef", price: "$15.95", desc: "Sliced beef stir-fried with green onions and white onions in a savory brown sauce." },
                { name: "Sweet & Sour Pork", price: "$12.95", desc: "Lightly battered pork with bell peppers, pineapple, and onions." }
            ]
        },
        {
            title: "Noodles & Rice",
            items: [
                { name: "House Special Fried Rice", price: "$11.95", desc: "Wok-fried rice with chicken, beef, shrimp, peas, carrots, and egg." },
                { name: "Beef Lo Mein", price: "$11.95", desc: "Soft egg noodles stir-fried with tender beef strips and vegetables." },
                { name: "Singapore Rice Noodles", price: "$12.95", desc: "Thin rice noodles stir-fried with curry powder, shrimp, chicken, and egg.", spicy: true },
                { name: "Vegetable Chow Fun", price: "$10.95", desc: "Wide flat rice noodles stir-fried with mixed crisp vegetables.", vegetarian: true }
            ]
        }
    ];

    return (
        <section id="menu" className="py-24 bg-dark relative">
            <div className="absolute inset-x-0 top-0 h-px bg-white/10"></div>
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="font-calligraphy text-5xl text-chineseRed block mb-4">菜單</span>
                    <h2 className="font-serif font-bold text-4xl md:text-5xl text-background">Extensive Menu</h2>
                    <p className="font-sans text-background/60 mt-4">100+ Authentic Dishes. Prices subject to change.</p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {categories.map((cat, idx) => (
                        <div key={idx}>
                            <h3 className="font-serif text-2xl text-gold border-b border-white/20 pb-4 mb-8 flex items-center gap-3">
                                {cat.title}
                            </h3>
                            <div className="flex flex-col gap-8">
                                {cat.items.map((item, i) => (
                                    <div key={i} className="group">
                                        <div className="flex justify-between items-baseline mb-2">
                                            <h4 className="font-sans font-bold text-lg text-background flex items-center gap-2 group-hover:text-chineseRed transition-colors">
                                                {item.name}
                                                {item.spicy && <Flame size={14} className="text-chineseRed"/>}
                                                {item.vegetarian && <Leaf size={14} className="text-green-500"/>}
                                            </h4>
                                            <span className="font-sans font-medium text-accent">{item.price}</span>
                                        </div>
                                        <p className="font-sans text-sm text-background/50 leading-relaxed border-b border-white/5 pb-6">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 flex justify-center">
                     <a href="https://www.grubhub.com/restaurant/lucky-express-307-e-3rd-st-bloomington/6670536?utm_source=google&utm_medium=organic&utm_campaign=place-action-link&delivery=true&rwg_token=AFd1xnEkhZQfjf9PB830NhoBiC2O9OcUQ3pmvizjGQAXYCeQRAsoSwp0v0KDn0_JTwhhCVnQ8OWwba2k1AIls00qAkgU_mUyaA%3D%3D" target="_blank" rel="noreferrer" className="btn-magnetic bg-background text-primary px-10 py-4 rounded-[2rem] font-bold shadow-2xl flex items-center gap-3 hover:bg-gold hover:text-white transition-colors">
                        Order the Full Menu Online <ArrowUpRight size={20}/>
                     </a>
                </div>
            </div>
        </section>
    );
};

// --- E. LOCATION / INFO PAGE ---
const Location = () => {
    return (
        <section id="location" className="py-32 bg-background relative overflow-hidden">
             <div className="absolute top-0 right-0 opacity-10 pointer-events-none translate-x-1/3 -translate-y-1/3">
                 <span className="font-calligraphy text-[40rem] text-dark leading-none">運</span>
             </div>
             
             <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-16 items-center">
                 <div className="w-full lg:w-1/2">
                    <span className="font-calligraphy text-4xl text-chineseRed block mb-4">地點</span>
                    <h2 className="font-serif font-bold text-4xl md:text-6xl text-primary mb-8">Visit Us</h2>
                    
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-dark/5 flex flex-col gap-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-accent/20 p-3 rounded-full text-accent mt-1">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-sans font-bold text-xl text-primary">Address</h4>
                                <p className="font-sans text-dark/70 mt-1">307 E. 3rd Street<br/>Bloomington, IN 47401</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start gap-4 border-t border-dark/5 pt-6">
                            <div className="bg-accent/20 p-3 rounded-full text-accent mt-1">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h4 className="font-sans font-bold text-xl text-primary">Hours</h4>
                                <div className="grid grid-cols-2 gap-x-8 gap-y-2 mt-2 font-sans text-dark/70 text-sm">
                                    <span>Mon - Thu:</span> <span>11:00 AM - 9:30 PM</span>
                                    <span>Fri - Sat:</span> <span>11:00 AM - 10:30 PM</span>
                                    <span>Sunday:</span> <span>12:00 PM - 9:30 PM</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 border-t border-dark/5 pt-6">
                            <div className="bg-accent/20 p-3 rounded-full text-accent mt-1">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-sans font-bold text-xl text-primary">Contact</h4>
                                <p className="font-sans text-dark/70 mt-1 font-medium">(812) 333-5262</p>
                            </div>
                        </div>

                        <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl text-chineseRed font-sans font-bold flex gap-3 text-sm items-center">
                            <div className="w-2 h-2 rounded-full bg-chineseRed animate-pulse"></div>
                            Please Note: We are a CASH ONLY establishment in-store.
                        </div>
                    </div>
                 </div>

                 <div className="w-full lg:w-1/2 h-[500px] bg-dark rounded-[3rem] overflow-hidden shadow-2xl relative">
                     <iframe 
                        className="w-full h-full grayscale opacity-80" 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3093.585721832049!2d-86.52843068255615!3d39.16142100000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886c66c30d32f511%3A0xeab50d24f0c43ab9!2s307%20E%203rd%20St%2C%20Bloomington%2C%20IN%2047401!5e0!3m2!1sen!2sus!4v1713200000000!5m2!1sen!2sus" 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade">
                    </iframe>
                 </div>
             </div>
        </section>
    );
};


// --- F. FOOTER ---
const Footer = () => {
    return (
        <footer className="bg-primary pt-24 pb-12 px-6 md:px-16 rounded-t-[4rem] relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] border-t border-white/5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-background mb-24">
                <div className="col-span-1 md:col-span-2 flex flex-col">
                    <div className="font-calligraphy text-2xl tracking-wide flex items-center gap-2 mb-4">
                        <span className="text-chineseRed text-3xl">喜客</span> 
                        <span className="font-serif text-accent">Lucky Express</span>
                    </div>
                    <p className="font-sans text-sm opacity-60 max-w-sm mb-8 leading-relaxed">
                        The definitive authentic Chinese culinary experience right here in Bloomington, IN.
                    </p>
                    <div className="flex flex-wrap gap-4 mt-4 text-white">
                         <a href="https://doordash.com/store/lucky-express-bloomington-884009/?utm_campaign=gpa&rwg_token=AFd1xnGSzI1vD_sbLuJtGS6waJgZnKyNaBJqexP_PxDjMIEvZLP6BiTuf6M16T-_0mNoPte3p-v9g5difxzwInLzzLWNVsS09w%3D%3D" target="_blank" rel="noreferrer" className="bg-white/10 hover:bg-[#EB1700] px-4 py-2 rounded-full transition-colors flex items-center gap-2 group">
                            <img src="https://cdn.simpleicons.org/doordash/white" className="h-3 w-3 brightness-[100]" alt="DoorDash"/> <span className="font-bold text-xs tracking-wide">DoorDash</span>
                         </a>
                         <a href="https://www.grubhub.com/restaurant/lucky-express-307-e-3rd-st-bloomington/6670536?utm_source=google&utm_medium=organic&utm_campaign=place-action-link&delivery=true&rwg_token=AFd1xnEkhZQfjf9PB830NhoBiC2O9OcUQ3pmvizjGQAXYCeQRAsoSwp0v0KDn0_JTwhhCVnQ8OWwba2k1AIls00qAkgU_mUyaA%3D%3D" target="_blank" rel="noreferrer" className="bg-white/10 hover:bg-[#FF8000] px-4 py-2 rounded-full transition-colors flex items-center gap-2 group">
                            <img src="https://cdn.simpleicons.org/grubhub/white" className="h-3 w-3 brightness-[100]" alt="Grubhub"/> <span className="font-bold text-xs tracking-wide">Grubhub</span>
                         </a>
                         <a href="https://www.ubereats.com/store/lucky-express/UnHDOsSJTVufhXrHcc-iSw?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas" target="_blank" rel="noreferrer" className="bg-white/10 hover:bg-[#06C167] px-4 py-2 rounded-full transition-colors flex items-center gap-2 group">
                            <img src="https://cdn.simpleicons.org/ubereats/white" className="h-3 w-3 brightness-[100]" alt="Uber Eats"/> <span className="font-bold text-xs tracking-wide">Uber Eats</span>
                         </a>
                    </div>
                </div>
                
                <div className="flex flex-col gap-4 font-sans">
                    <h4 className="font-bold text-accent mb-4 uppercase tracking-widest text-xs">Jump To</h4>
                    <a href="#menu" className="opacity-60 hover:opacity-100 hover:text-gold transition-colors">Menu</a>
                    <a href="#testimonials" className="opacity-60 hover:opacity-100 hover:text-gold transition-colors">Reviews</a>
                    <a href="#location" className="opacity-60 hover:opacity-100 hover:text-gold transition-colors">Hours & Location</a>
                </div>

                <div className="flex flex-col gap-4 font-sans">
                    <h4 className="font-bold text-accent mb-4 uppercase tracking-widest text-xs">Contact</h4>
                    <span className="opacity-60 text-sm">307 E. 3rd Street<br/>Bloomington, IN 47401</span>
                    <span className="opacity-60 font-bold text-white mt-4">(812) 333-5262</span>
                </div>
            </div>
            <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-sans text-white/30 gap-4">
                <span>© {new Date().getFullYear()} Lucky Express. All rights reserved.</span>
                <div className="flex gap-4">
                    <span>Authentic Szechuan</span>
                    <span>Cash Only in Store</span>
                </div>
            </div>
        </footer>
    );
};

function App() {
  return (
    <>
      <div className="noise-bg"></div>
      <Navbar />
      <Hero />
      <Testimonials />
      <FullMenu />
      <Location />
      <Footer />
    </>
  )
}

export default App;
