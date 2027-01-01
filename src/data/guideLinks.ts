import type { CalculatorCategory } from '../types';

/**
 * Small, reviewed guide-link metadata for calculator pages.
 * Keep this separate from the full guide registry so calculator routes do not
 * pull every long-form guide body into their JavaScript bundle.
 */
export const GUIDE_LINKS_BY_CATEGORY: Partial<
  Record<CalculatorCategory, Array<{ slug: string; name: string }>>
> = {
  finance: [
    { slug: 'complete-home-buying-guide', name: 'The Complete Home Buying Guide' },
    { slug: 'debt-payoff-strategy-guide', name: 'Debt Payoff Strategy: Snowball, Avalanche, and Every Method Between' },
    { slug: 'compound-interest-savings-guide', name: 'Compound Interest and Growing Your Savings' },
  ],
  health: [
    { slug: 'tdee-macros-complete-guide', name: 'TDEE, Macros, and Your Calorie Target' },
    { slug: 'bmi-body-fat-weight-guide', name: 'BMI, Body Fat, and Understanding Your Weight' },
  ],
  fitness: [
    { slug: 'running-pace-training-zones-guide', name: 'Running Pace, Heart Rate Zones, and Training Plans' },
  ],
  construction: [
    { slug: 'home-renovation-math-guide', name: 'Home Renovation Math: Measure Twice, Calculate Once' },
  ],
  conversion: [
    { slug: 'cooking-by-weight-guide', name: 'Cooking by Weight: Why Grams Beat Cups Every Time' },
  ],
  math: [
    { slug: 'understanding-percentages-guide', name: 'Understanding Percentages: From Discounts to Margins' },
    { slug: 'how-to-use-a-scientific-calculator', name: 'How to Use a Scientific Calculator: Degrees, Radians, Logs and Notation' },
  ],
  time: [
    { slug: 'date-planning-countdown-guide', name: 'Date Planning, Countdowns, and Work Hour Calculations' },
  ],
};
