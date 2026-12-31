import { PricingTier, Testimonial, Benefit } from './types';
import { Clock, TrendingUp, Shield, Users, CheckCircle, Smartphone, Zap, BarChart3, MessageSquare, Calendar, MapPin, Search, Megaphone, Globe, Layers, Radio } from 'lucide-react';

export const SALES_OS_TIERS: PricingTier[] = [
  {
    name: "Foundation",
    monthlyPrice: 0, // Hidden in UI
    sixMonthPrice: 0,
    leadsMonthly: 0,
    features: [
      "AI-powered CRM",
      "SMS, Voice & Social AI",
      "Booking Automation",
      "Pipeline Management",
      "Reporting Dashboard"
    ]
  }
];

export const GROWTH_AI_TIERS: PricingTier[] = [
  {
    name: "Silver Tier",
    monthlyPrice: 0, // Hidden in UI
    sixMonthPrice: 0,
    leadsMonthly: 0,
    features: [
      "Local Maps & AI Search",
      "AI Visibility Optimization"
    ]
  },
  {
    name: "Gold Tier",
    monthlyPrice: 0, // Hidden in UI
    sixMonthPrice: 0,
    leadsMonthly: 0,
    isPopular: true,
    features: [
      "Everything in Silver, plus:",
      "AI-Powered CRM",
      "24/7 AI Assistant"
    ]
  },
  {
    name: "Platinum Tier",
    monthlyPrice: 0, // Hidden in UI
    sixMonthPrice: 0,
    leadsMonthly: 0,
    features: [
      "Everything in Gold, plus:",
      "Google Advertising (Smart Traffic)"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Catherine C.",
    headline: "Revolutionized Sales Funnel",
    content: "I have been using their system for less than a month and the results I have been getting are insane. It provides structure and a lot of appointments I wouldn't have the time to book on my own.",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    name: "Tim S.",
    headline: "Maximized Operational Efficiency",
    content: "I was on call with a client and received a New Lead SMS. Less than 10mn later, another notification that the appointment was booked in my calendar. That was Awesome! I also love the notes my AI assistant adds.",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    name: "John S.",
    headline: "Superior Lead Quality",
    content: "I couldn't find time to follow up with leads and was tracking everything manually. With the new AI Powered CRM, I have more time to focus on selling instead of chasing leads.",
    image: "https://picsum.photos/100/100?random=3"
  }
];

export const BENEFITS: Benefit[] = [
  {
    title: "Responds in < 60 Seconds",
    description: "Captures attention while prospects are still engaged and interested.",
    icon: "zap"
  },
  {
    title: "Follows Up Without Effort",
    description: "Persistent, timely touchpoints that nurture every lead to conversion.",
    icon: "clock"
  },
  {
    title: "Engages Across Channels",
    description: "Meets prospects wherever they prefer to communicate (SMS, Voice, Social).",
    icon: "message-square"
  },
  {
    title: "Keeps Calendar Full",
    description: "Automated booking ensures a steady stream of qualified appointments.",
    icon: "calendar"
  }
];

export const GROWTH_SYSTEM_COMPONENTS = [
    {
        id: "01",
        title: "AI Search Optimization",
        desc: "Structured data and signals that help AI systems understand and recommend your business.",
        icon: Zap
    },
    {
        id: "02",
        title: "Local Maps & Search Authority",
        desc: "Dominant presence in Google Maps, local search, and emerging discovery platforms.",
        icon: MapPin
    },
    {
        id: "03",
        title: "24/7 AI Assistant",
        desc: "Instant response to calls, chats, forms, and social messages — no opportunity missed.",
        icon: MessageSquare
    },
    {
        id: "04",
        title: "AI-Powered CRM",
        desc: "Lead capture, automated follow-up, and conversion tracking in one system.",
        icon: Layers
    },
    {
        id: "05",
        title: "Online Advertising",
        desc: "Strategic demand acceleration layered on top of the foundation.",
        icon: Megaphone
    }
];
