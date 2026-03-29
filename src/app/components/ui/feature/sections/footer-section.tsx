import Link from "next/link";

export function FooterSection() {
  const footerSections = [
    {
      title: <><span className="uppercase">A</span>bout</>,
      items: ["About Us"]
    },
    {
      title: "Help",
      items: ["Contact Us"]
    }
  ];

  const contactInfo = [
    { label: "Email", value: "support@flightwatch.com", capitalize: false }
  ];

  return (
    <div className="w-full bg-neutral-100 py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo Section */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 relative">
                <div className="w-6 h-6 absolute top-1 left-1 border-2 border-brand rounded-sm" />
              </div>
              <div className="text-black text-2xl font-bold font-sans">
                FLIGHTWATCH
              </div>
            </div>
            <p className="text-black font-sans max-w-64">
                Fly Smarter, Save More!
            </p>
          </div>

          {/* Navigation Sections */}
          {footerSections.map((section, index) => (
            <div key={index} className="flex flex-col gap-6">
              <h3 className="text-black text-xl font-bold font-sans">{section.title}</h3>
              <div className="flex flex-col gap-4">
                {section.items.map((item) => (
                  <Link
                    key={item}
                    href="/under-construction"
                    className="text-black font-sans capitalize leading-tight cursor-pointer hover:text-brand transition-colors"
                  >
                    {item}
                  </Link>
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
                  <a
                    href={`mailto:${contact.value}`}
                    className={`font-bold font-sans ${contact.capitalize ? 'capitalize' : ''} hover:text-brand transition-colors cursor-pointer`}
                  >
                    {contact.value}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-black opacity-20 my-8" />

        <p className="text-center text-black text-sm font-sans">
          © 2025 NextLine Labs. All rights reserved, Company no. 45769658.
        </p>
      </div>
    </div>
  );
}