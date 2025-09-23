import { Plane } from "lucide-react";
import { cn } from "~/lib/utils";

interface DashedLineWithPlaneProps {
  size?: "sm" | "md" | "lg" | "xl";
  orientation?: "horizontal" | "vertical";
  className?: string;
}

const sizeConfig = {
  sm: {
    horizontal: {
      lineWidth: "w-24",
      lineHeight: "h-0",
      borderWidth: "border-t",
      planeContainer: "w-6 h-6",
      planeIcon: "w-4 h-4",
      planeOffset: "-top-[12px] left-1/2 -translate-x-1/2",
      planeRotation: "rotate-45"
    },
    vertical: {
      lineWidth: "w-0",
      lineHeight: "h-12",
      borderWidth: "border-l",
      planeContainer: "w-6 h-6",
      planeIcon: "w-4 h-4",
      planeOffset: "-left-[12px] top-1/2 -translate-y-1/2",
      planeRotation: "rotate-[135deg]"
    }
  },
  md: {
    horizontal: {
      lineWidth: "w-32",
      lineHeight: "h-0",
      borderWidth: "border-t-2",
      planeContainer: "w-8 h-8",
      planeIcon: "w-6 h-6",
      planeOffset: "-top-[16px] left-1/2 -translate-x-1/2",
      planeRotation: "rotate-45"
    },
    vertical: {
      lineWidth: "w-0",
      lineHeight: "h-30",
      borderWidth: "border-l-2",
      planeContainer: "w-8 h-8",
      planeIcon: "w-6 h-6",
      planeOffset: "-left-[15px] top-1/2 -translate-y-1/2",
      planeRotation: "rotate-[135deg]"
    }
  },
  lg: {
    horizontal: {
      lineWidth: "w-42",
      lineHeight: "h-0",
      borderWidth: "border-t-[2px]",
      planeContainer: "w-10 h-10",
      planeIcon: "w-7 h-7",
      planeOffset: "-top-[19px] left-1/2 -translate-x-1/2",
      planeRotation: "rotate-45"
    },
    vertical: {
      lineWidth: "w-0",
      lineHeight: "h-25",
      borderWidth: "border-l-[3px]",
      planeContainer: "w-10 h-10",
      planeIcon: "w-7 h-7",
      planeOffset: "-left-[20px] top-1/2 -translate-y-1/2",
      planeRotation: "rotate-[135deg]"
    }
  },
  xl: {
    horizontal: {
      lineWidth: "w-60",
      lineHeight: "h-0",
      borderWidth: "border-t-[2px]",
      planeContainer: "w-10 h-10",
      planeIcon: "w-7 h-7",
      planeOffset: "-top-[19px] left-1/2 -translate-x-1/2",
      planeRotation: "rotate-45"
    },
    vertical: {
      lineWidth: "w-0",
      lineHeight: "h-25",
      borderWidth: "border-l-[3px]",
      planeContainer: "w-10 h-10",
      planeIcon: "w-7 h-7",
      planeOffset: "-left-[20px] top-1/2 -translate-y-1/2",
      planeRotation: "rotate-[135deg]"
    }
  }
};

export function DashedLineWithPlane({ size = "md", orientation = "horizontal", className }: DashedLineWithPlaneProps) {
  const config = sizeConfig[size][orientation];

  return (
    <div className={cn("relative", className)}>
      {/* Dashed Line */}
      <div className={cn(
        config.lineWidth,
        config.lineHeight,
        config.borderWidth,
        "border-dashed border-white"
      )} />

      {/* Plane Icon Container */}
      <div className={cn(
        "absolute bg-neutral-900 rounded-full flex items-center justify-center",
        config.planeContainer,
        config.planeOffset
      )}>
        <Plane className={cn(config.planeIcon, "text-brand", config.planeRotation)} />
      </div>
    </div>
  );
}