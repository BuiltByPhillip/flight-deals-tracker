import { MapPin, DollarSign, Bell, Plane } from "lucide-react";

export function HowItWorksSection() {
  return (
    <div className="mx-4 sm:mx-8 md:mx-16 mb-16">
      <div className="max-w-[1280px] px-4 sm:px-8 md:px-16 lg:px-28 py-16 relative bg-neutral-900 rounded-3xl flex flex-col justify-start items-start gap-2.5 overflow-hidden mx-auto">
        {/* Background decorative elements */}
        <div className="w-96 h-52 absolute left-[808px] top-[-43px] opacity-5 bg-green-500/10 rounded-full blur-3xl" />
        <div className="w-96 h-52 absolute left-[-303px] top-[-100px] opacity-5 bg-green-500/10 rounded-full blur-3xl" />
        <div className="w-80 h-40 absolute left-[80px] top-[306px] opacity-5 bg-green-500/10 rounded-full blur-3xl" />

        <div className="self-stretch flex flex-col justify-start items-center gap-14">
          {/* Header Section */}
          <div className="self-stretch relative flex flex-col justify-center items-center gap-3">
            <div className="self-stretch text-center">
              <span className="text-white text-2xl sm:text-3xl md:text-4xl font-bold font-sans leading-[48px]">How </span>
              <span className="text-green-500 text-2xl sm:text-3xl md:text-4xl font-bold font-sans leading-[48px]">FlightMafia</span>
              <span className="text-white text-2xl sm:text-3xl md:text-4xl font-bold font-sans leading-[48px]"> Works</span>
            </div>
            <div className="w-full max-w-[556px] text-center text-white text-base font-normal font-sans leading-relaxed px-4">
              Track flight prices effortlessly and get notified when your dream trip becomes affordable. Set your preferences once and let us handle the rest.
            </div>
          </div>

          {/* Steps Section */}
          <div className="self-stretch relative">
            {/* Mobile: Vertical Layout */}
            <div className="flex flex-col gap-12 lg:hidden">
              {/* Step 1 */}
              <div className="flex flex-col items-center gap-6 text-center">
                <div className="w-16 h-16 relative bg-green-500 rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10 backdrop-blur-md overflow-hidden flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-neutral-900" />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-white text-2xl sm:text-3xl font-bold font-sans leading-9">Set Your Route</div>
                  <div className="text-white text-base font-normal font-sans leading-relaxed max-w-72 mx-auto">
                    Enter your departure and destination cities with your preferred travel dates.
                  </div>
                </div>
              </div>

              {/* Mobile Connector */}
              <div className="flex justify-center">
                <div className="w-0.5 h-12 bg-white/30"></div>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center gap-6 text-center">
                <div className="w-16 h-16 relative bg-green-500 rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10 backdrop-blur-md overflow-hidden flex items-center justify-center">
                  <DollarSign className="w-8 h-8 text-neutral-900" />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-white text-2xl sm:text-3xl font-bold font-sans leading-9">Set Target Price</div>
                  <div className="text-white text-base font-normal font-sans leading-relaxed max-w-72 mx-auto">
                    Tell us your maximum budget and we'll track prices across all airlines.
                  </div>
                </div>
              </div>

              {/* Mobile Connector */}
              <div className="flex justify-center">
                <div className="w-0.5 h-12 bg-white/30"></div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center gap-6 text-center">
                <div className="w-16 h-16 relative bg-green-500 rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10 backdrop-blur-md overflow-hidden flex items-center justify-center">
                  <Bell className="w-8 h-8 text-neutral-900" />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-white text-2xl sm:text-3xl font-bold font-sans leading-9">Get Notified</div>
                  <div className="text-white text-base font-normal font-sans leading-relaxed max-w-72 mx-auto">
                    Receive instant alerts when flight prices drop below your target price.
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop: Horizontal Layout */}
            <div className="hidden lg:flex lg:justify-between lg:items-start relative">
              {/* Step 1 */}
              <div className="w-72 flex flex-col justify-start items-center gap-6">
                <div className="w-16 h-16 relative bg-green-500 rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10 backdrop-blur-md overflow-hidden flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-neutral-900" />
                </div>
                <div className="self-stretch flex flex-col justify-start items-center gap-1">
                  <div className="self-stretch text-center text-white text-3xl font-bold font-sans leading-9">Set Your Route</div>
                  <div className="self-stretch text-center text-white text-base font-normal font-sans leading-relaxed">
                    Enter your departure and destination cities with your preferred travel dates.
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="w-72 flex flex-col justify-start items-center gap-6">
                <div className="w-16 h-16 relative bg-green-500 rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10 backdrop-blur-md overflow-hidden flex items-center justify-center">
                  <DollarSign className="w-8 h-8 text-neutral-900" />
                </div>
                <div className="self-stretch flex flex-col justify-start items-center gap-1">
                  <div className="self-stretch text-center text-white text-3xl font-bold font-sans leading-9">Set Target Price</div>
                  <div className="self-stretch text-center text-white text-base font-normal font-sans leading-relaxed">
                    Tell us your maximum budget and we'll track prices across all airlines.
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="w-72 flex flex-col justify-start items-center gap-6">
                <div className="w-16 h-16 relative bg-green-500 rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10 backdrop-blur-md overflow-hidden flex items-center justify-center">
                  <Bell className="w-8 h-8 text-neutral-900" />
                </div>
                <div className="self-stretch flex flex-col justify-start items-center gap-1">
                  <div className="self-stretch text-center text-white text-3xl font-bold font-sans leading-9">Get Notified</div>
                  <div className="self-stretch text-center text-white text-base font-normal font-sans leading-relaxed">
                    Receive instant alerts when flight prices drop below your target price.
                  </div>
                </div>
              </div>

              {/* Connecting Lines */}
              <div className="absolute top-8 left-[232px] w-52 h-0 border-t-2 border-dashed border-white z-10"></div>
              <div className="absolute top-8 left-[611px] w-52 h-0 border-t-2 border-dashed border-white z-10"></div>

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