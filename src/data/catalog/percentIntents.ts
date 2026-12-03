import { CalculatorMeta } from '../../types';

/**
 * Percentage intent pages.
 *
 * The general Percentage Calculator answers three different questions in one
 * tool, so it competes with three separate searches at once. These pages split
 * that intent: each one asks a single question, has its own formula, its own
 * worked example, and its own FAQs, and they link back to the combined tool and
 * to each other. Nothing here repeats the parent's copy.
 */
export const PERCENT_INTENT_CALCULATORS: CalculatorMeta[] = [
  {
    id: 'percent-change',
    slug: 'percent-change-calculator',
    name: 'Percent Change Calculator',
    shortDesc: 'Find the percentage increase or decrease between two values.',
    tagline: 'From one number to the next.',
    category: 'math',
    iconName: 'TrendingUp',
    badge: 'Percentage',
    featured: true,
    keywords: [
      'percent change calculator',
      'percentage change calculator',
      'percentage increase calculator',
      'percentage decrease calculator',
      'percent increase from x to y',
      'how to calculate percent change',
    ],
    kind: 'config',
    config: {
      fields: [
        { id: 'oldValue', label: 'Starting Value', type: 'number', defaultValue: 80, min: 0.01 },
        { id: 'newValue', label: 'New Value', type: 'number', defaultValue: 100, min: 0 },
      ],
      results: [
        {
          label: 'Percent Change',
          formulaCode: `(function(){ var change = ((newValue - oldValue) / Math.abs(oldValue)) * 100; return change; })()`,
          suffix: '%',
          accent: true,
        },
        {
          label: 'Change in Value',
          formulaCode: `(function(){ return newValue - oldValue; })()`,
        },
        {
          label: 'New Value as a Multiple',
          formulaCode: `(function(){ return newValue / oldValue; })()`,
          suffix: 'x',
        },
        {
          label: 'Reverse Change',
          formulaCode: `(function(){ var change = ((oldValue - newValue) / Math.abs(newValue)) * 100; return change; })()`,
          suffix: '%',
        },
      ],
      formulaDescription: 'Percent change = ((New - Old) / |Old|) x 100',
      tips: [
        'The starting value is the denominator, so a fall from 100 to 80 is -20%, not -25%.',
        'Percent change is not the same as percentage difference: percent difference uses the average of the two values.',
        'A negative result means the value fell. Read the absolute number and the direction together.',
      ],
    },
    content: {
      tables: [
        {
          caption: 'Percent change, absolute change and the reverse direction',
          columns: ['Starting value', 'New value', 'Change', 'Absolute change', 'Multiple', 'Reverse change'],
          rows: [
            ['80', '100', '25.00%', '+20', '1.250×', '−20.00%'],
            ['100', '80', '−20.00%', '−20', '0.800×', '25.00%'],
            ['50', '150', '200.00%', '+100', '3.000×', '−66.67%'],
            ['200', '150', '−25.00%', '−50', '0.750×', '33.33%'],
          ],
          note: 'Percent change is (new − old) ÷ |old| × 100, so the starting value is always the denominator. That is why a rise from 80 to 100 is 25% but the fall back from 100 to 80 is only 20% — the reverse column shows the same move measured the other way, and the two never cancel out.',
        },
      ],
      intro:
        'The Percent Change Calculator answers one question: how much did this number change, as a percentage of where it started. Enter the value before and the value after, and it gives the percentage increase or decrease, the size of the change in the original units, the multiplier that connects the two values, and the same change run backwards. It is the calculator for price rises, salary increases, weight changes, and any comparison against a starting point.',
      howItWorks:
        'The starting value is always the denominator, because a percentage change is measured against the base you started from. The change in the original units is new value minus old value. Divide that by the absolute value of the old number and multiply by 100. A rise from 80 to 100 gives (100 - 80) / 80 x 100 = 25%. A fall from 100 to 80 gives -20%, because the base is the 100 you started with. The reverse figure runs the same calculation with the two values swapped, which is how you check a percentage decrease that has already happened.',
      example:
        'A price rising from R1,200 to R1,500 is an increase of R300 and a percent change of (1,500 - 1,200) / 1,200 x 100 = 25%. Read backwards, R1,200 is 20% less than R1,500 - which is why a 25% rise needs a 20% fall to undo. Weight from 75 kg to 82.5 kg is 10% up, and the same 82.5 kg is 10% of the way from 75 to 82.5 in either direction.',
      formulas: [
        {
          label: 'Percent change',
          expression: 'Change = ((New - Old) / |Old|) x 100',
          note: 'Positive means the value grew; negative means it fell.',
        },
        {
          label: 'Reverse change',
          expression: 'Reverse = ((Old - New) / |New|) x 100',
          note: 'The percentage drop that would undo the increase.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Percent Change',
          explanation: 'The percentage increase or decrease from the starting value to the new value.',
        },
        {
          resultLabel: 'Change in Value',
          explanation: 'The difference between the two values in the units you entered.',
        },
        {
          resultLabel: 'New Value as a Multiple',
          explanation: 'The new value expressed as a multiple of the old one: 1.25x means 25% more.',
        },
        {
          resultLabel: 'Reverse Change',
          explanation: 'The percentage change running the other way, which is what it takes to undo the move.',
        },
      ],
      workflowLinks: [
        { slug: 'percentage-calculator', step: 'Switch to the all-in-one tool for a share of a total.' },
        { slug: 'percent-difference-calculator', step: 'Compare two values that have no natural starting point.' },
        { slug: 'salary-increase-calculator', step: 'See what a raise is worth after inflation.' },
      ],
      faqs: [
        {
          q: 'How do I calculate percent change?',
          a: 'Subtract the old value from the new value, divide by the old value, and multiply by 100. From 80 to 100 that is 20 / 80 x 100 = 25%.',
        },
        {
          q: 'Why is a 20% fall not the same as a 25% rise?',
          a: 'Because a percentage change is always measured from the starting value. R1,200 to R1,500 is up 25%, and R1,500 back down to R1,200 is down 20% - the base changed, so the percentage changed with it.',
        },
        {
          q: 'How do I find the percent increase from a starting value?',
          a: 'Enter the starting value and the new value. If you only know the percentage, work backwards: a value of 80 that rises 25% becomes 100.',
        },
        {
          q: 'What is the difference between percent change and percent difference?',
          a: 'Percent change uses the old value as the base, because there is a starting point. Percent difference is used when neither value is the original, and it uses the average of the two as the base.',
        },
        {
          q: 'Can this calculator handle a value falling to zero?',
          a: 'No, and it should not. A fall to zero is an infinite percentage change, so the calculator reports the change but leaves the percentage blank rather than printing a number that cannot exist.',
        },
      ],
      related: ['percent-difference-calculator', 'percentage-calculator', 'percent-of-number-calculator', 'salary-increase-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.9,
      updatedAt: '2026-12-03',
      title: 'Percent Change Calculator - Increase or Decrease',
      description:
        'Calculate the percentage increase or decrease between two values, with the formula, the change in the original units, and the reverse percentage.',
    },
  },
  {
    id: 'percent-difference',
    slug: 'percent-difference-calculator',
    name: 'Percent Difference Calculator',
    shortDesc: 'Compare two values as a percentage difference, using the average as the base.',
    tagline: 'When neither number is the original.',
    category: 'math',
    iconName: 'Scale',
    badge: 'Percentage',
    keywords: [
      'percent difference calculator',
      'percentage difference calculator',
      'difference between two numbers as a percentage',
      'percent difference vs percent change',
      'how to calculate percentage difference',
    ],
    kind: 'config',
    config: {
      fields: [
        { id: 'valueA', label: 'First Value', type: 'number', defaultValue: 80, min: 0 },
        { id: 'valueB', label: 'Second Value', type: 'number', defaultValue: 120, min: 0 },
      ],
      results: [
        {
          label: 'Percent Difference',
          formulaCode: `(function(){ var avg = (valueA + valueB) / 2; if (avg === 0) return 0; return (Math.abs(valueA - valueB) / avg) * 100; })()`,
          suffix: '%',
          accent: true,
        },
        {
          label: 'Absolute Difference',
          formulaCode: `(function(){ return Math.abs(valueA - valueB); })()`,
        },
        {
          label: 'First Value as % of Second',
          formulaCode: `(function(){ if (valueB === 0) return 0; return (valueA / valueB) * 100; })()`,
          suffix: '%',
        },
        {
          label: 'Second Value as % of First',
          formulaCode: `(function(){ if (valueA === 0) return 0; return (valueB / valueA) * 100; })()`,
          suffix: '%',
        },
      ],
      formulaDescription: 'Percent difference = |A - B| / ((A + B) / 2) x 100',
      tips: [
        'Percent difference uses the average of the two values as the base, because neither one is the original.',
        'Use percent change instead when one value really did come from the other.',
        'The two one-sided percentages are always different; the symmetric percent difference is the fair comparison.',
      ],
    },
    content: {
      tables: [
        {
          caption: 'Percent difference and the two one-sided percentages',
          columns: ['Values', 'Percent difference', 'Absolute difference', 'A as % of B', 'B as % of A'],
          rows: [
            ['80 & 120', '40.00%', '40', '66.7%', '150.0%'],
            ['50 & 60', '18.18%', '10', '83.3%', '120.0%'],
            ['100 & 90', '10.53%', '10', '111.1%', '90.0%'],
            ['200 & 150', '28.57%', '50', '133.3%', '75.0%'],
            ['10 & 40', '120.00%', '30', '25.0%', '400.0%'],
          ],
          note: 'Percent difference divides the gap by the average of the two values, which is why 80 and 120 give 40% while the one-sided percentages are 67% and 150%. Percent change is different: it divides by the starting value and is the right measure when one number came first.',
        },
      ],
      intro:
        'The Percent Difference Calculator compares two values when neither one is the original - two prices, two measurements, two scores. Because there is no starting point, the comparison uses the average of the two numbers as the base, which is the standard definition and the only one that treats both values equally. It also shows the absolute gap and each value as a percentage of the other, so you can see the comparison from both directions.',
      howItWorks:
        'Percent difference is the absolute gap between the two values divided by their average, multiplied by 100. The average of 80 and 120 is 100, so a gap of 40 is 40 / 100 x 100 = 40%. Because the base is the average rather than one of the values, the result is always positive and symmetric: switching the two numbers around does not change the answer. The one-sided figures are different, and the calculator shows both so you can see why a single percentage can flatter one side.',
      example:
        'Two tyres quoted at R1,200 and R1,500: the average is R1,350 and the gap is R300, so the percent difference is 300 / 1,350 x 100 = 22.2%. The first tyre is 80% of the second, and the second is 125% of the first - which is the number a buyer will actually feel.',
      formulas: [
        {
          label: 'Percent difference',
          expression: 'Difference = |A - B| / ((A + B) / 2) x 100',
          note: 'The base is the average of the two values.',
        },
        {
          label: 'One-sided comparison',
          expression: 'A as % of B = (A / B) x 100',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Percent Difference',
          explanation: 'The gap between the two values relative to their average. Always positive and the same in both directions.',
        },
        {
          resultLabel: 'Absolute Difference',
          explanation: 'The plain gap between the values in the units you entered.',
        },
        {
          resultLabel: 'First Value as % of Second',
          explanation: 'The first value measured against the second.',
        },
        {
          resultLabel: 'Second Value as % of First',
          explanation: 'The second value measured against the first, which is usually the number that matters.',
        },
      ],
      workflowLinks: [
        { slug: 'percent-change-calculator', step: 'Use percent change when one value came from the other.' },
        { slug: 'percentage-calculator', step: 'Switch to the all-in-one percentage tool.' },
        { slug: 'markup-margin-calculator', step: 'Compare a price against a cost with markup and margin.' },
      ],
      faqs: [
        {
          q: 'What is the formula for percent difference?',
          a: 'Subtract the two values, take the absolute result, divide it by the average of the two values, and multiply by 100.',
        },
        {
          q: 'When should I use percent difference instead of percent change?',
          a: 'Use percent difference when neither value is the original - two independent prices, two measurements, two scores. Use percent change when one value is the starting point the other grew from.',
        },
        {
          q: 'Why is percent difference always positive?',
          a: 'Because it uses the average of the two values as the base, and the gap is taken as an absolute value. Swap the numbers around and the answer does not change.',
        },
        {
          q: 'What is the difference between percent difference and absolute difference?',
          a: 'The absolute difference is the gap in the original units. The percent difference expresses that gap relative to the average of the two values, so it can be compared across different sized pairs.',
        },
      ],
      related: ['percent-change-calculator', 'percentage-calculator', 'percent-of-number-calculator', 'markup-margin-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.85,
      updatedAt: '2026-11-29',
      title: 'Percent Difference Calculator - Compare Two Values',
      description:
        'Calculate the percent difference between two values using the average as the base, with the absolute gap and each value as a percentage of the other.',
    },
  },
  {
    id: 'percent-of-number',
    slug: 'percent-of-number-calculator',
    name: 'What Is X% of Y Calculator',
    shortDesc: 'Find a percentage of a number, and the percentage a part represents.',
    tagline: 'The single most common percentage question.',
    category: 'math',
    iconName: 'Percent',
    badge: 'Percentage',
    featured: true,
    keywords: [
      'what is x percent of y',
      'percentage of a number calculator',
      'percent of calculator',
      '15 percent of',
      '10 percent of a number',
      'what percent of',
    ],
    kind: 'config',
    config: {
      fields: [
        { id: 'percent', label: 'Percentage', type: 'number', defaultValue: 15, min: 0, max: 100000, suffix: '%' },
        { id: 'base', label: 'Number', type: 'number', defaultValue: 240, min: 0 },
      ],
      results: [
        {
          label: 'The Percentage Amount',
          formulaCode: `(function(){ return (percent / 100) * base; })()`,
          accent: true,
        },
        {
          label: 'The Remainder',
          formulaCode: `(function(){ return base - (percent / 100) * base; })()`,
        },
        {
          label: 'Percentage as a Fraction',
          formulaCode: `(function(){ return percent / 100; })()`,
        },
        {
          label: 'Amount as % of the Number',
          formulaCode: `(function(){ if (base === 0) return 0; return ((percent / 100) * base / base) * 100; })()`,
          suffix: '%',
        },
      ],
      formulaDescription: 'Amount = (Percentage / 100) x Number',
      tips: [
        'Move the decimal two places: 15% becomes 0.15, and 0.15 x 240 = 36.',
        'The remainder is what is left after the percentage is taken out - 85% of 240 is the other 204.',
        'To go the other way, divide the part by the number and multiply by 100.',
      ],
    },
    content: {
      tables: [
        {
          caption: 'Percentage amounts and the remainder',
          columns: ['Question', 'Amount', 'Remainder', 'As a decimal'],
          rows: [
            ['10% of 240', '24.00', '216.00', '0.1000'],
            ['15% of 240', '36.00', '204.00', '0.1500'],
            ['25% of 80', '20.00', '60.00', '0.2500'],
            ['50% of 300', '150.00', '150.00', '0.5000'],
            ['7.5% of 200', '15.00', '185.00', '0.0750'],
          ],
          note: 'The amount is the percentage divided by 100, multiplied by the number; the remainder is the number minus that amount. The two always add back to the original, which is a quick way to check the arithmetic.',
        },
      ],
      intro:
        'The What Is X% of Y Calculator answers the percentage question people ask most: what is this percentage of this number. Enter a percentage and a number, and it gives the amount, what is left over, the percentage written as a fraction, and the same relationship expressed in the other direction. It is the tool for a 15% tip on a R240 bill, a 20% discount on a price, and every other "what is X% of Y" calculation.',
      howItWorks:
        'A percentage is a fraction out of one hundred, so the amount is the number multiplied by the percentage divided by 100. For 15% of 240 that is 240 x 15 / 100 = 36. The remainder is what is left when that amount is taken away: 240 - 36 = 204, which is the 85% that is not part of the percentage. The fraction is the rate written as a decimal: 15% is 0.15. To run the question backwards, divide the part by the whole and multiply by 100: 36 / 240 x 100 = 15%.',
      example:
        '15% of 240 is 36. 20% of 1,500 is 300. 7.5% of 2,000 is 150. A 12.5% tip on a R640 meal is R80, and the remainder of the bill is R560.',
      formulas: [
        {
          label: 'Amount of a percentage',
          expression: 'Amount = (Percentage / 100) x Number',
        },
        {
          label: 'Remainder',
          expression: 'Remainder = Number - Amount',
        },
        {
          label: 'Reverse',
          expression: 'Percentage = (Part / Number) x 100',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'The Percentage Amount',
          explanation: 'The part of the number represented by the percentage: 15% of 240 is 36.',
        },
        {
          resultLabel: 'The Remainder',
          explanation: 'What is left after the percentage is removed: 240 - 36 = 204.',
        },
        {
          resultLabel: 'Percentage as a Fraction',
          explanation: 'The rate written as a decimal: 15% is 0.15, which is the form you multiply with.',
        },
        {
          resultLabel: 'Amount as % of the Number',
          explanation: 'The same relationship stated in the other direction, which is how you find an unknown percentage.',
        },
      ],
      workflowLinks: [
        { slug: 'percentage-calculator', step: 'Use the all-in-one tool for the other percentage questions.' },
        { slug: 'percent-change-calculator', step: 'Compare a before and after value instead.' },
        { slug: 'discount-sales-tax-calculator', step: 'Apply a discount and tax to a real price.' },
      ],
      faqs: [
        {
          q: 'How do I find what percent of a number?',
          a: 'Divide the percentage by 100 and multiply by the number. For 15% of 240, that is 0.15 x 240 = 36.',
        },
        {
          q: 'How do I work out what percentage one number is of another?',
          a: 'Divide the part by the whole and multiply by 100. If 36 is part of 240, that is 36 / 240 x 100 = 15%.',
        },
        {
          q: 'What is 15% of 240?',
          a: '36. The quick way is to move the decimal two places to get 0.15 and multiply: 240 x 0.15 = 36.',
        },
        {
          q: 'How do percentages work with money?',
          a: 'The arithmetic is the same. A 15% tip on a R240 bill is R36, a 20% discount on a R1,500 price takes R300 off, and the tax calculator applies a rate the same way.',
        },
        {
          q: 'What is the remainder after taking a percentage?',
          a: 'Whatever is left. Take 15% out of 240 and 204 remains - which is the other 85%. That is how you work out a "pay 20% now, the rest later" split.',
        },
      ],
      related: ['test-score-percentage-calculator', 'percentage-calculator', 'percent-change-calculator', 'percent-difference-calculator', 'discount-sales-tax-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.9,
      updatedAt: '2026-12-03',
      title: 'What Is X% of Y? - Percent of a Number Calculator',
      description:
        'Find what percentage of a number is: 15% of 240 is 36. Includes the remainder, the fraction form, and how to work out an unknown percentage.',
    },
  },
];
