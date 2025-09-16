import { MapPin, DollarSign, Bell, Plane } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      icon: MapPin,
      title: "Set Your Route",
      description: "Enter your departure and destination cities with your preferred travel dates."
    },
    {
      icon: DollarSign,
      title: "Set Target Price",
      description: "Tell us your maximum budget and we'll track prices across all airlines."
    },
    {
      icon: Bell,
      title: "Get Notified",
      description: "Receive instant alerts when flight prices drop below your target price."
    }
  ];

  const StepCard = ({ step, index }: { step: typeof steps[0], index: number }) => {
    const IconComponent = step.icon;
    return (
      <div className="w-72 flex flex-col items-center gap-6 text-center lg:text-center">
        <div className="w-16 h-16 bg-green-500 rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10 backdrop-blur-md flex items-center justify-center">
          <IconComponent className="w-8 h-8 text-neutral-900" />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-white text-2xl sm:text-3xl font-bold font-sans leading-9">{step.title}</h3>
          <p className="text-white font-sans leading-relaxed max-w-72 mx-auto lg:mx-0">
            {step.description}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="mx-4 sm:mx-8 md:mx-16 mb-16">
      <div className="max-w-[1280px] px-4 sm:px-8 md:px-16 lg:px-28 py-16 relative bg-neutral-900 rounded-3xl overflow-hidden mx-auto">
        {/* Background decorative elements */}
        <div className="absolute w-96 h-52 left-[808px] top-[-43px] opacity-5 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute w-96 h-52 left-[-303px] top-[-100px] opacity-5 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute w-80 h-40 left-[80px] top-[306px] opacity-5 bg-green-500/10 rounded-full blur-3xl" />

        <div className="flex flex-col items-center gap-14">
          {/* Header */}
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-sans leading-[48px] mb-3">
              <span className="text-white">How </span>
              <span className="text-green-500">FlightMafia</span>
              <span className="text-white"> Works</span>
            </h2>
            <p className="max-w-[556px] text-white font-sans leading-relaxed px-4">
              Track flight prices effortlessly and get notified when your dream trip becomes affordable. Set your preferences once and let us handle the rest.
            </p>
          </div>

          {/* Steps */}
          <div className="relative w-full">
            {/* Mobile: Vertical Layout */}
            <div className="flex flex-col items-center gap-12 lg:hidden">
              {steps.map((step, index) => (
                <div key={index}>
                  <StepCard step={step} index={index} />
                  {index < steps.length - 1 && (
                    <div className="flex justify-center mt-12">
                      <div className="w-0.5 h-12 bg-white/30" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop: Horizontal Layout */}
            <div className="hidden lg:flex lg:justify-between lg:items-start relative">
              {steps.map((step, index) => (
                <StepCard key={index} step={step} index={index} />
              ))}

              {/* Connecting Lines */}
              <div className="absolute top-8 left-[232px] w-52 h-0 border-t-2 border-dashed border-white z-10" />
              <div className="absolute top-8 left-[611px] w-52 h-0 border-t-2 border-dashed border-white z-10" />

              {/* Plane Icons */}
              <div className="absolute top-[24px] left-[348px] z-20">
                <div className="w-8 h-8 bg-neutral-900 rounded-full flex items-center justify-center">
                  <Plane className="w-6 h-6 text-green-500 rotate-45" />
                </div>
              </div>
              <div className="absolute top-[24px] left-[741px] z-20">
                <div className="w-8 h-8 bg-neutral-900 rounded-full flex items-center justify-center">
                  <Plane className="w-6 h-6 text-green-500 rotate-45" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}