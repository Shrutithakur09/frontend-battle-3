export const pricingMatrix = {
  tiers: {
    starter: {
      name: 'Starter',
      basePrice: 500,
      billingPeriod: 'per month',
      features: [
        'Up to 10,000 monthly automations',
        'Basic workflow builder',
        '3 custom integrations',
        'Email support',
        'Data retention: 30 days',
        'Standard API access',
      ],
      description: 'Perfect for small teams getting started',
      cta: 'Get Started',
      popular: false,
    },
    pro: {
      name: 'Pro',
      basePrice: 1500,
      billingPeriod: 'per month',
      features: [
        'Unlimited automations',
        'Advanced workflow builder with AI suggestions',
        '15 custom integrations',
        'Priority email & chat support',
        'Data retention: 90 days',
        'Premium API access',
        'Team collaboration tools',
        'Custom workflows library',
      ],
      description: 'Ideal for growing teams',
      cta: 'Get Started',
      popular: true,
    },
    enterprise: {
      name: 'Enterprise',
      basePrice: 4500,
      billingPeriod: 'per month',
      features: [
        'Everything in Pro',
        'Unlimited custom integrations',
        'Unlimited team members',
        '24/7 dedicated support',
        'Data retention: 1 year',
        'Advanced API access with webhooks',
        'SSO & advanced security',
        'SLA guarantee',
        'Custom training & onboarding',
        'Advanced analytics dashboard',
      ],
      description: 'For enterprise-scale operations',
      cta: 'Contact Sales',
      popular: false,
    },
  },
  currencies: {
    INR: {
      symbol: '₹',
      code: 'INR',
      rate: 1,
      label: 'Indian Rupees',
    },
    USD: {
      symbol: '$',
      code: 'USD',
      rate: 0.012,
      label: 'US Dollars',
    },
    EUR: {
      symbol: '€',
      code: 'EUR',
      rate: 0.011,
      label: 'Euros',
    },
  },
  discounts: {
    monthly: 1.0,
    annual: 0.8, // 20% discount for annual billing
  },
};

export interface PricingTier {
  name: string;
  basePrice: number;
  billingPeriod: string;
  features: string[];
  description: string;
  cta: string;
  popular: boolean;
}

export interface Currency {
  symbol: string;
  code: string;
  rate: number;
  label: string;
}

export function calculatePrice(
  basePrice: number,
  currencyRate: number,
  billingCycle: 'monthly' | 'annual'
): number {
  const discountMultiplier =
    billingCycle === 'annual'
      ? pricingMatrix.discounts.annual
      : pricingMatrix.discounts.monthly;

  return Math.round(basePrice * currencyRate * discountMultiplier);
}

export function formatPrice(
  price: number,
  currencySymbol: string,
  isAnnual: boolean
): string {
  const totalAnnual = isAnnual ? price * 12 : price;
  return `${currencySymbol}${totalAnnual.toLocaleString()}`;
}

export function formatMonthlyPrice(
  price: number,
  currencySymbol: string
): string {
  return `${currencySymbol}${price.toLocaleString()}`;
}
