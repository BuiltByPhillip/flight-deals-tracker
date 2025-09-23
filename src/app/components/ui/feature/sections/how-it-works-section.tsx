"use client";

import { MapPin, DollarSign, Bell } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { DashedLineWithPlane } from "~/app/components/ui/feature/dashed-line-with-plane";

export function HowItWorksSection() {
  const steps = [
    {
      icon: MapPin,
      title: "Set Your Route",
      description: "Enter your departure and destination with your preferred travel dates."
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
    const cardRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(cardRef, { once: true, amount: 0.3 });

    return (
      <motion.div
        ref={cardRef}
        className="w-72 flex flex-col items-center gap-6 text-center lg:text-center"
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
        transition={{
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94],
          delay: index * 0.2
        }}
      >
        <motion.div
          className="w-16 h-16 bg-brand rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10 backdrop-blur-md flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
            delay: index * 0.2 + 0.3
          }}
        >
          <IconComponent className="w-8 h-8 text-neutral-900" />
        </motion.div>
        <div className="flex flex-col gap-1">
          <h3 className="text-white text-2xl sm:text-3xl font-bold font-sans leading-9">{step.title}</h3>
          <p className="text-muted-foreground font-sans leading-relaxed max-w-72 mx-auto lg:mx-0">
            {step.description}
          </p>
        </div>
      </motion.div>
    );
  };

  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  return (
    <div className="w-full">
      <div className="w-full px-4 sm:px-6 xl:px-28 py-16 relative bg-neutral-900 rounded-3xl overflow-hidden mx-auto">
        <div className="flex flex-col items-center gap-14">
          {/* Header */}
          <motion.div
            ref={headerRef}
            className="text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-sans leading-[48px]">
              <span className="text-white">How </span>
              <span className="text-brand">FlightMafia</span>
              <span className="text-white"> Works</span>
            </h2>
            <motion.p
              className="text-muted-foreground font-sans leading-relaxed px-4 pt-2 max-w-lg sm:max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.2
              }}
            >
              Track flight prices effortlessly and get notified when{" "}
              <span className="hidden sm:inline"><br/></span>
              your dream trip becomes affordable. Set your{" "}
              <span className="hidden sm:inline"><br/></span>
              preferences once and let us handle the rest.
            </motion.p>
          </motion.div>

          {/* Steps */}
          <div className="relative w-full">
            {/* Mobile: Vertical Layout */}
            <div className="flex flex-col items-center gap-8 lg:hidden">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  <StepCard step={step} index={index} />
                  {index < steps.length - 1 && (
                    <div className="mt-8">
                      <DashedLineWithPlane
                        size="md"
                        orientation="vertical"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop: Grid Layout */}
            <div className="hidden lg:grid lg:grid-cols-5 lg:items-start lg:gap-0">
              {/* Step 1 */}
              <div className="flex justify-center">
                {steps[0] && <StepCard step={steps[0]} index={0} />}
              </div>

              {/* Line 1 */}
              <motion.div
                className="flex items-center justify-center pt-8"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={headerInView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: 0.8
                }}
              >
                <div className="lg:hidden">
                  <DashedLineWithPlane size="lg" orientation="horizontal" />
                </div>
                <div className="hidden lg:block 2xl:hidden">
                  <DashedLineWithPlane size="lg" orientation="horizontal" />
                </div>
                <div className="hidden 2xl:block">
                  <DashedLineWithPlane size="xl" orientation="horizontal" />
                </div>
              </motion.div>

              {/* Step 2 */}
              <div className="flex justify-center">
                {steps[1] && <StepCard step={steps[1]} index={1} />}
              </div>

              {/* Line 2 */}
              <motion.div
                className="flex items-center justify-center pt-8"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={headerInView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: 1.2
                }}
              >
                <div className="lg:hidden">
                  <DashedLineWithPlane size="lg" orientation="horizontal" />
                </div>
                <div className="hidden lg:block 2xl:hidden">
                  <DashedLineWithPlane size="lg" orientation="horizontal" />
                </div>
                <div className="hidden 2xl:block">
                  <DashedLineWithPlane size="xl" orientation="horizontal" />
                </div>
              </motion.div>

              {/* Step 3 */}
              <div className="flex justify-center">
                {steps[2] && <StepCard step={steps[2]} index={2} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}