export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = `<span class="relative z-10 flex items-center gap-2">Protocol Engaged <span class="material-symbols-outlined text-[18px]">check_circle</span></span>`;
    btn.style.backgroundColor = '#10b981'; // Success Green
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.backgroundColor = '';
        e.target.reset();
    }, 3000);
  };

  return (
    <>
      <div className="relative pt-32 pb-section-gap overflow-hidden">
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop relative z-10">
          {/* Hero Header */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-20">
            <div className="md:col-span-8">
              <p className="font-label-caps text-label-caps text-electric-violet mb-stack-md uppercase tracking-[0.2em]">Contact Engineering</p>
              <h1 className="font-display-xl text-[40px] sm:text-[60px] md:text-display-lg text-on-surface mb-stack-lg leading-none">LET'S BUILD THE <br/><span className="text-primary">NEXT FRONTIER.</span></h1>
            </div>
            <div className="md:col-span-4 self-end">
              <p className="font-body-lg text-body-lg text-on-surface-variant">We partner with global leaders to engineer high-stakes digital infrastructures. Reach out to initiate your digital transformation journey.</p>
            </div>
          </div>
          
          {/* Main Contact Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            {/* Contact Form (Glass Bento) */}
            <div className="lg:col-span-7 glass-card p-stack-lg md:p-12">
              <form className="space-y-stack-lg" id="contactForm" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Full Name</label>
                    <input className="w-full bg-surface-dark border-glass-border text-on-surface focus:border-electric-violet focus:ring-0 px-4 py-3 h-14" placeholder="John Doe" type="text" required/>
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Email Address</label>
                    <input className="w-full bg-surface-dark border-glass-border text-on-surface focus:border-electric-violet focus:ring-0 px-4 py-3 h-14" placeholder="john@company.com" type="email" required/>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Phone Number</label>
                    <input className="w-full bg-surface-dark border-glass-border text-on-surface focus:border-electric-violet focus:ring-0 px-4 py-3 h-14" placeholder="+1 (555) 000-0000" type="tel"/>
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Subject</label>
                    <select className="w-full bg-surface-dark border-glass-border text-on-surface focus:border-electric-violet focus:ring-0 px-4 py-3 h-14">
                      <option>Strategic Partnership</option>
                      <option>Product Development</option>
                      <option>Infrastructure Modernization</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Message</label>
                  <textarea className="w-full bg-surface-dark border-glass-border text-on-surface focus:border-electric-violet focus:ring-0 px-4 py-3" placeholder="Tell us about your project goals..." rows="5" required></textarea>
                </div>
                <div className="pt-stack-md">
                  <button className="group relative inline-flex items-center justify-between w-full md:w-auto bg-electric-violet text-white px-12 py-4 font-label-caps text-label-caps uppercase overflow-hidden transition-all duration-300 active:scale-95" type="submit">
                    <span className="relative z-10 flex items-center gap-2">Initialize Protocol <span className="material-symbols-outlined text-[18px]">rocket_launch</span></span>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  </button>
                </div>
              </form>
            </div>
            
            {/* Contact Details & Map */}
            <div className="lg:col-span-5 flex flex-col gap-gutter">
              {/* Direct Contact Info */}
              <div className="glass-card p-stack-lg space-y-8 flex-grow">
                <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase border-b border-glass-border pb-4">Direct Channels</h3>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 flex items-center justify-center bg-surface-dark border border-glass-border group-hover:border-electric-violet transition-colors">
                    <span className="material-symbols-outlined text-electric-violet">mail</span>
                  </div>
                  <div>
                    <p className="font-label-caps text-[12px] text-on-tertiary-container uppercase mb-1">Global Inquiries</p>
                    <a className="font-headline-lg text-headline-lg hover:text-electric-violet transition-colors" href="mailto:intelligence@turbodocs.engineering">intelligence@turbodocs.eng</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 flex items-center justify-center bg-surface-dark border border-glass-border group-hover:border-electric-violet transition-colors">
                    <span className="material-symbols-outlined text-electric-violet">call</span>
                  </div>
                  <div>
                    <p className="font-label-caps text-[12px] text-on-tertiary-container uppercase mb-1">Operations Command</p>
                    <p className="font-headline-lg text-headline-lg">+244 923 000 000</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 flex items-center justify-center bg-surface-dark border border-glass-border group-hover:border-electric-violet transition-colors">
                    <span className="material-symbols-outlined text-electric-violet">distance</span>
                  </div>
                  <div>
                    <p className="font-label-caps text-[12px] text-on-tertiary-container uppercase mb-1">Headquarters</p>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">Largo do Lumeji, Edifício BCI, <br/>Luanda, Angola</p>
                  </div>
                </div>
              </div>
              
              {/* Map Placeholder Container */}
              <div className="glass-card h-64 overflow-hidden relative group p-0">
                <img alt="TurboDocs HQ Location" className="w-full h-full object-cover grayscale opacity-60 group-hover:scale-105 transition-transform duration-700 m-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB7bu4US5sO0S5vOorCsDhQLQlGam0rtwRy0K1JqQBIIqhpms_LelGbi-T21sNIogHuZMRWGKKHVmYufeTAzaddG26CNGqtf3JPaj5IJC46d_z3YMY_JCV3I5URCBi9WKRk1Em448HbrC3ufImh9-w045xPXLQyQvx-y2NW-dJN8A05_7erK7NQ-aAH9FzI0zPxAMu-IdhzzX_dTHeLxHDH2F_IxfzCPxw0PFmmT6SFafzGxxluga3tbdW75raLK-KvZ8SsvZLWVK_"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <span className="w-3 h-3 bg-electric-violet rounded-full animate-pulse"></span>
                  <span className="font-label-caps text-[12px] uppercase">Live Ops Center</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Achievement Stats Break */}
          <div className="mt-section-gap grid grid-cols-2 md:grid-cols-4 gap-gutter border-t border-glass-border pt-stack-lg">
            <div className="text-center md:text-left">
              <p className="font-stat-number text-stat-number text-on-surface">24/7</p>
              <p className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Support uptime</p>
            </div>
            <div className="text-center md:text-left">
              <p className="font-stat-number text-stat-number text-on-surface">15+</p>
              <p className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Strategic Hubs</p>
            </div>
            <div className="text-center md:text-left">
              <p className="font-stat-number text-stat-number text-on-surface">4hr</p>
              <p className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Response Target</p>
            </div>
            <div className="text-center md:text-left">
              <p className="font-stat-number text-stat-number text-on-surface">99%</p>
              <p className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Client Retention</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
