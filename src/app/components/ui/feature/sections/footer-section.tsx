export function FooterSection() {
  return (
    <div className="w-full bg-neutral-100 py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo Section */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 relative">
                <div className="w-6 h-6 absolute top-1 left-1 border-2 border-green-500 rounded-sm" />
              </div>
              <div className="text-black text-2xl font-bold font-sans leading-9">
                FLIGHTMAFIA
              </div>
            </div>
            <div className="text-black text-base font-normal font-sans max-w-64">
              Easily book and manage your tickets anytime, anywhere!
            </div>
          </div>

          {/* About Section */}
          <div className="flex flex-col gap-6">
            <div className="text-black text-xl font-bold font-sans leading-normal">
              <span className="uppercase">A</span>bout
            </div>
            <div className="flex flex-col gap-4">
              <div className="text-black text-base font-normal font-sans capitalize leading-tight cursor-pointer hover:text-green-500 transition-colors">
                About Us
              </div>
              <div className="text-black text-base font-normal font-sans capitalize leading-tight cursor-pointer hover:text-green-500 transition-colors">
                Savings
              </div>
              <div className="text-black text-base font-normal font-sans capitalize leading-tight cursor-pointer hover:text-green-500 transition-colors">
                Pro
              </div>
              <div className="text-black text-base font-normal font-sans capitalize leading-tight cursor-pointer hover:text-green-500 transition-colors">
                Careers
              </div>
            </div>
          </div>

          {/* Help Section */}
          <div className="flex flex-col gap-6">
            <div className="text-black text-xl font-bold font-sans leading-normal">Help</div>
            <div className="flex flex-col gap-4">
              <div className="text-black text-base font-normal font-sans capitalize leading-tight cursor-pointer hover:text-green-500 transition-colors">
                FAQS
              </div>
              <div className="text-black text-base font-normal font-sans capitalize leading-tight cursor-pointer hover:text-green-500 transition-colors">
                Customer help
              </div>
              <div className="text-black text-base font-normal font-sans capitalize leading-tight cursor-pointer hover:text-green-500 transition-colors">
                Payment Methods
              </div>
              <div className="text-black text-base font-normal font-sans capitalize leading-tight cursor-pointer hover:text-green-500 transition-colors">
                Contact Us
              </div>
            </div>
          </div>

          {/* Have Questions Section */}
          <div className="flex flex-col gap-6">
            <div className="text-black text-xl font-bold font-sans leading-normal">Have Questions?</div>
            <div className="flex flex-col gap-4">
              <div className="text-black text-base leading-snug">
                <span className="font-normal font-sans capitalize">Phone</span><br/>
                <span className="font-bold font-sans capitalize">+35-09617-111-888</span>
              </div>
              <div className="text-black text-base leading-snug">
                <span className="font-normal font-sans">Email</span><br/>
                <span className="font-bold font-sans">flightmafia@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div className="w-full h-px bg-black opacity-20 my-8" />

        {/* Copyright */}
        <div className="text-center text-black text-sm font-normal font-sans leading-tight">
          © 2025 FlightMafia. All rights reserved.
        </div>
      </div>
    </div>
  );
}