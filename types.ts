export interface PricingTier {
  name: string;
  monthlyPrice: number;
  sixMonthPrice: number;
  leadsMonthly: number;
  features: string[];
  isPopular?: boolean;
}

export interface Testimonial {
  name: string;
  role?: string;
  headline: string;
  content: string;
  image: string;
}

export interface StatItem {
  value: string;
  label: string;
  description: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}