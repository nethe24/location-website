declare module "lucide-react" {
  import * as React from "react";

  export interface LucideProps extends React.SVGProps<SVGSVGElement> {
    absoluteStrokeWidth?: boolean;
    size?: string | number;
  }

  export type LucideIcon = React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;

  export const ArrowRight: LucideIcon;
  export const BadgeCheck: LucideIcon;
  export const Bell: LucideIcon;
  export const Building2: LucideIcon;
  export const CalendarCheck: LucideIcon;
  export const Camera: LucideIcon;
  export const Car: LucideIcon;
  export const ChevronDown: LucideIcon;
  export const Clock3: LucideIcon;
  export const Crown: LucideIcon;
  export const Facebook: LucideIcon;
  export const Gauge: LucideIcon;
  export const Gem: LucideIcon;
  export const Handshake: LucideIcon;
  export const Instagram: LucideIcon;
  export const KeyRound: LucideIcon;
  export const MapPin: LucideIcon;
  export const MessageCircle: LucideIcon;
  export const Music2: LucideIcon;
  export const Phone: LucideIcon;
  export const Plane: LucideIcon;
  export const Quote: LucideIcon;
  export const ShieldCheck: LucideIcon;
  export const Sparkles: LucideIcon;
  export const Star: LucideIcon;
}
