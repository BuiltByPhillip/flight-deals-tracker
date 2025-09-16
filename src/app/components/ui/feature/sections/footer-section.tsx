export function FooterSection() {
  const footerSections = [
    {
      title: <><span className="uppercase">A</span>bout</>,
      items: ["About Us", "Savings", "Pro", "Careers"]
    },
    {
      title: "Help",
      items: ["FAQS", "Customer help", "Payment Methods", "Contact Us"]
    }
  ];

  const contactInfo = [
    { label: "Phone", value: "+35-09617-111-888", capitalize: true },
    { label: "Email", value: "flightmafia@gmail.com", capitalize: false }
  ];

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
              <div className="text-black text-2xl font-bold font-sans">
                FLIGHTMAFIA
              </div>
            </div>
            <p className="text-black font-sans max-w-64">
              Easily book and manage your tickets anytime, anywhere!
            </p>
          </div>

          {/* Navigation Sections */}
          {footerSections.map((section, index) => (
            <div key={index} className="flex flex-col gap-6">
              <h3 className="text-black text-xl font-bold font-sans">{section.title}</h3>
              <div className="flex flex-col gap-4">
                {section.items.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-black font-sans capitalize leading-tight cursor-pointer hover:text-green-500 transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}

          {/* Contact Section */}
          <div className="flex flex-col gap-6">
            <h3 className="text-black text-xl font-bold font-sans">Have Questions?</h3>
            <div className="flex flex-col gap-4">
              {contactInfo.map((contact) => (
                <div key={contact.label} className="text-black leading-snug">
                  <span className={`font-sans ${contact.capitalize ? 'capitalize' : ''}`}>
                    {contact.label}
                  </span>
                  <br/>
                  <span className={`font-bold font-sans ${contact.capitalize ? 'capitalize' : ''}`}>
                    {contact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-black opacity-20 my-8" />

        <p className="text-center text-black text-sm font-sans">
          © 2025 FlightMafia. All rights reserved.
        </p>
      </div>
    </div>
  );
}