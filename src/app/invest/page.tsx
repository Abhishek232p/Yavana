import Navbar from '@/components/yavana/Navbar';
import Footer from '@/components/yavana/Footer';
import SectionDivider from '@/components/yavana/SectionDivider';

export const metadata = {
  title: 'Investment & Partnership | YAVANĀ Pushkar',
  description: 'Business and partnership enquiries for YAVANĀ, a project by KAVITT Consulting.',
};

export default function InvestPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-light">
      <Navbar onReserveClick={() => {}} />

      <main className="flex-1 pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-gold text-xs tracking-widest uppercase font-sans mb-4 block">
              Business Enquiry
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">
              Investment & Partnership
            </h1>
            <p className="text-charcoal-light/80 font-serif text-lg max-w-2xl mx-auto">
              YAVANĀ is an independent hospitality brand. Strategic development and partnership enquiries are managed by KAVITT Consulting.
            </p>
          </div>

          <SectionDivider variant="minimal" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
            
            <div>
              <h2 className="text-2xl font-serif text-charcoal mb-6">The Concept</h2>
              <div className="space-y-4 text-charcoal-light/80 font-sans text-sm font-light leading-relaxed">
                <p>
                  YAVANĀ is a premium café and hospitality concept rooted in Pushkar, Rajasthan. Our focus is on delivering exceptional quality through carefully sourced coffee, fresh ingredients, and a highly considered physical space.
                </p>
                <p>
                  We are open to conversations regarding strategic hospitality partnerships, brand collaborations, and property expansion opportunities that align with our core values of quiet quality and grounded hospitality.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-serif text-charcoal mb-6">Project Leadership</h2>
              <div className="bg-ivory p-8 border border-gold/10">
                <h3 className="text-lg font-serif text-charcoal mb-4">KAVITT Consulting</h3>
                <p className="text-charcoal-light/80 font-sans text-sm font-light mb-6">
                  KAVITT Consulting serves as the strategic and project lead for YAVANĀ, handling all business, investment, and partnership interfaces.
                </p>
                
                <div className="space-y-3 font-sans text-sm">
                  <div className="flex gap-4">
                    <span className="text-charcoal-light/60 w-16">Phone</span>
                    <a href="tel:+917387949950" className="text-charcoal hover:text-gold transition-colors">+91 73879 49950</a>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-charcoal-light/60 w-16">Website</span>
                    <a href="https://www.kavitt.co.in/" target="_blank" rel="noopener noreferrer" className="text-charcoal hover:text-gold transition-colors">www.kavitt.co.in</a>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-24 max-w-2xl mx-auto">
            <h2 className="text-2xl font-serif text-charcoal mb-8 text-center">Contact Form</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-sans tracking-widest uppercase text-charcoal-light/60 mb-2">Name</label>
                  <input type="text" id="name" className="w-full bg-ivory border border-gold/20 px-4 py-3 focus:outline-none focus:border-gold/50 text-sm font-sans" />
                </div>
                <div>
                  <label htmlFor="org" className="block text-xs font-sans tracking-widest uppercase text-charcoal-light/60 mb-2">Organisation</label>
                  <input type="text" id="org" className="w-full bg-ivory border border-gold/20 px-4 py-3 focus:outline-none focus:border-gold/50 text-sm font-sans" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-xs font-sans tracking-widest uppercase text-charcoal-light/60 mb-2">Email</label>
                  <input type="email" id="email" className="w-full bg-ivory border border-gold/20 px-4 py-3 focus:outline-none focus:border-gold/50 text-sm font-sans" />
                </div>
                <div>
                  <label htmlFor="type" className="block text-xs font-sans tracking-widest uppercase text-charcoal-light/60 mb-2">Enquiry Type</label>
                  <select id="type" className="w-full bg-ivory border border-gold/20 px-4 py-3 focus:outline-none focus:border-gold/50 text-sm font-sans appearance-none rounded-none">
                    <option value="">Select Type</option>
                    <option value="investment">Investment</option>
                    <option value="partnership">Strategic Partnership</option>
                    <option value="collaboration">Brand Collaboration</option>
                    <option value="property">Property / Development</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-sans tracking-widest uppercase text-charcoal-light/60 mb-2">Message</label>
                <textarea id="message" rows={5} className="w-full bg-ivory border border-gold/20 px-4 py-3 focus:outline-none focus:border-gold/50 text-sm font-sans"></textarea>
              </div>

              <button type="button" className="w-full bg-olive hover:bg-olive-dark text-white px-6 py-4 font-sans text-sm tracking-widest uppercase transition-colors">
                Submit Enquiry
              </button>
            </form>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
