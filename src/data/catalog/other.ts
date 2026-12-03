import { CalculatorMeta } from '../../types';

export const FOOD_CALCULATORS: CalculatorMeta[] = [
  {
    id: 'recipe-scaling',
    slug: 'recipe-scaling-calculator',
    name: 'Recipe Scaler',
    shortDesc: 'Scale any recipe ingredient to your desired serving count.',
    tagline: 'Cook for two or twenty without the arithmetic.',
    category: 'food',
    iconName: 'ChefHat',
    badge: 'Kitchen',
    keywords: ['recipe scaler', 'recipe scaling', 'scale recipe', 'servings calculator', 'cooking math', 'ingredient ratio'],
    kind: 'config',
    config: {
      fields: [
        { id: 'originalServings', label: 'Original Servings', type: 'number', defaultValue: 4, min: 1 },
        { id: 'newServings', label: 'Desired Servings', type: 'number', defaultValue: 6, min: 1 },
        { id: 'amount', label: 'Ingredient Amount', type: 'number', defaultValue: 250, min: 0 },
      ],
      results: [
        { label: 'Scaled Amount', formulaCode: 'amount * (newServings / originalServings)', accent: true },
        { label: 'Scale Factor', formulaCode: 'newServings / originalServings', suffix: 'x' },
        { label: 'Amount per Serving', formulaCode: 'amount / originalServings' },
      ],
      formulaDescription: 'Scaled = Original Amount x (Desired Servings / Original Servings)',
      tips: [
        'Most recipes scale linearly, but spice amounts often need only a gentle increase.',
        'For baking, scaling by weight rather than volume gives the most consistent results.',
        'Doubling a recipe does not halve the cooking time — larger batches usually take slightly longer.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Scaling a 250-unit ingredient amount',
          columns: ['Servings', 'Scale factor', 'Scaled amount', 'Per serving'],
          rows: [
            ['2 → 4', '2.00x', '500.0', '125.0'],
            ['4 → 6', '1.50x', '375.0', '62.5'],
            ['6 → 4', '0.67x', '166.7', '41.7'],
            ['8 → 12', '1.50x', '375.0', '31.3'],
          ],
          note: 'The scale factor is desired servings ÷ original servings, and the amount per serving stays fixed at the original amount divided by original servings — that invariant is what makes the scaling correct. Leavening, salt and strong spices often need less than a linear increase when a batch grows.',
        },
      ],
      intro:
        'The Recipe Scaler converts one ingredient amount from the recipe\u2019s original serving count to the number you actually want to cook. It reports the scale factor as well, so you can apply the same multiplier to the rest of the ingredients without recalculating each one.',
      howItWorks:
        'The scale factor is the desired servings divided by the original servings, and every ingredient amount is multiplied by it. Ratios are preserved, which is why the dish still tastes like itself — doubling a recipe means every component doubles, not just the obvious ones. The per-serving amount is also reported, which is the figure to use when you want to scale a single portion rather than the whole recipe.',
      example:
        'Scaling a 4-serving recipe that uses 250 g of rice to 6 servings gives a factor of 1.5 and 375 g of rice. Going the other way, from 6 servings to 2 is a factor of 0.33, so the same 250 g becomes 83 g. The per-serving amount is 62.5 g, and multiplying that by any serving count gives the right quantity directly.',
      formulas: [
        {
          label: 'Scaled Ingredient',
          expression: 'Scaled = Amount × (Desired Servings / Original Servings)',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Scaled Amount',
          explanation:
            'The ingredient quantity adjusted by the serving ratio, keeping the recipe proportions intact.',
        },
        {
          resultLabel: 'Scale Factor',
          explanation:
            'The multiplier applied to every ingredient — 1.5x means half again as much of everything.',
        },
        {
          resultLabel: 'Amount per Serving',
          explanation:
            'How much of the ingredient one serving contains, useful for building portions directly.',
        },
      ],
      workflowLinks: [
        { slug: 'cups-to-grams-calculator', step: 'Convert scaled volumes into precise weights.' },
        { slug: 'ratio-proportion-calculator', step: 'Apply the same scaling logic to any proportional problem.' },
        { slug: 'meal-cost-calculator', step: 'Price the scaled batch per serving.' },
      ],
      faqs: [
        { q: 'How do I scale a recipe?', a: 'Divide the servings you want by the original servings, then multiply every ingredient by that factor. Here that factor is shown as a result, so you can carry it across the recipe after scaling one ingredient.' },
        { q: 'Do spices scale the same way?', a: 'Not always. Doubling a recipe and doubling the chilli can push a dish past pleasant, so taste as you go and increase strong spices more gently. Salt scales more linearly but is still worth adding in stages.' },
        { q: 'Does scaling affect cooking time?', a: 'Often, but not predictably. Baking time barely changes for a larger batch of the same depth, while a bigger volume on the hob can need extra minutes to come to temperature. Cook to the visual cue rather than the clock.' },
        { q: 'Why is scaling by weight better for baking?', a: 'Because volume measurements of flour and sugar vary with how packed they are. A cup of flour can weigh anywhere from 120 to 150 g, so doubling by volume can compound a 20% error. A scale removes that variable entirely.' },
        { q: 'Can I scale down as well as up?', a: 'Yes. A factor below 1 shrinks the recipe, which is how you go from six servings to two. Small batches are less forgiving — an egg is hard to split — so round to the nearest practical amount and expect slight differences.' },
      ],
      related: ['cups-to-grams-calculator', 'ratio-proportion-calculator', 'meal-cost-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.7,
      updatedAt: '2026-11-29',
      title: 'Recipe Scaler - Scale Any Recipe by Servings',
      description: 'Scale every ingredient in a recipe up or down to the number of servings you need, keeping the ratios exactly the same. Includes a worked example.',
    },
  },
  {
    id: 'meal-cost',
    slug: 'meal-cost-calculator',
    name: 'Cost per Meal Calculator',
    shortDesc: 'Work out the cost of each serving from a total recipe price.',
    tagline: 'Price your home cooking accurately.',
    category: 'food',
    iconName: 'Utensils',
    keywords: ['cost per meal', 'meal cost', 'serving cost', 'recipe cost', 'food budgeting', 'cost per serving'],
    kind: 'config',
    config: {
      fields: [
        { id: 'totalCost', label: 'Total Recipe Cost', type: 'number', defaultValue: 18, min: 0, prefix: '$' },
        { id: 'servings', label: 'Number of Servings', type: 'number', defaultValue: 4, min: 1 },
      ],
      results: [
        { label: 'Cost per Serving', formulaCode: 'totalCost / servings', prefix: '$', accent: true },
        { label: 'Cost per 30 Servings', formulaCode: 'totalCost / servings * 30', prefix: '$' },
      ],
      formulaDescription: 'Cost per Serving = Total Cost / Servings',
      tips: [
        'Compare home cooking against takeout by the per-serving price.',
        'Include the full cost of the recipe, not just one ingredient.',
        'Pantry staples like oil, spices and stock are easy to forget — add a rough share if you want a true figure.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Cost per serving and per 30 servings',
          columns: ['Recipe cost', 'Servings', 'Cost per serving', 'Cost per 30 servings'],
          rows: [
            ['$12', '4', '$3.00', '$90.00'],
            ['$18', '4', '$4.50', '$135.00'],
            ['$24', '6', '$4.00', '$120.00'],
            ['$30', '8', '$3.75', '$112.50'],
          ],
          note: 'Cost per serving is total recipe cost ÷ servings, and the 30-serving column simply multiplies it, which is the calculator’s second formula. The figure only holds if the recipe cost includes everything used — oil, spices and stock are the usual omissions.',
        },
      ],
      intro:
        'The Cost per Meal Calculator divides what a recipe cost to make by the number of servings it produced, giving the price of one plate. It also restates that figure across thirty servings, which is the comparison that matters when the decision is whether to cook at home through a working month.',
      howItWorks:
        'Total recipe cost is divided by the serving count. The only judgement is what belongs in the total: everything used, including partial packs whose remainder stays in the cupboard. Counting a whole pack of an ingredient you used a third of overstates the meal; counting nothing for oil and seasoning understates it. Dividing by servings rather than by weight also assumes the portions are equal, which is a reasonable approximation for most home cooking.',
      example:
        '$18 of ingredients across four servings is $4.50 a plate, or $135 across thirty servings. Compare that with $12 takeout per meal: the same month would cost $360, so the home-cooked choice saves about $225. A cheaper recipe at $9 total and four servings comes to $2.25 a plate, or $67.50 for the month.',
      formulas: [
        {
          label: 'Cost per Serving',
          expression: 'Serving Cost = Total Cost / Servings',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Cost per Serving',
          explanation:
            'The price of one plate, giving you a direct comparison against takeout and delivery.',
        },
        {
          resultLabel: 'Cost per 30 Servings',
          explanation:
            'The same price extended across a month of one serving a day, useful for budgeting against a takeout habit.',
        },
      ],
      workflowLinks: [
        { slug: 'recipe-scaling-calculator', step: 'Scale the recipe to match your serving needs.' },
        { slug: 'discount-sales-tax-calculator', step: 'Compare meal costs against restaurant promos.' },
        { slug: 'tip-calculator', step: 'Add service and tip when the meal is eaten out.' },
      ],
      faqs: [
        { q: 'How do I calculate the cost of a home-cooked meal?', a: 'Add the cost of everything used in the recipe, then divide by the number of servings. The awkward part is partial packs: if you use a third of a jar, count a third of its price rather than the whole jar.' },
        { q: 'What should I include in the cost?', a: 'All ingredients actually used, plus a fair share of oil, spices and stock if you want a full figure. Energy costs are usually ignored — a home oven run for an hour may add less than a dollar depending on local rates.' },
        { q: 'Is home cooking always cheaper?', a: 'Per serving, almost always, and the gap widens with portion size. The exceptions are dishes built on expensive ingredients — a steak dinner at home can approach a cheap restaurant price once everything is counted.' },
        { q: 'Why divide by servings and not by weight?', a: 'Because people serve themselves by portion, not by gram. A recipe that produces four bowls costs a quarter of the total per bowl regardless of what each weighs. If your portions are very uneven, weight-based cost per 100 g is the fairer measure.' },
        { q: 'Does this include labour?', a: 'No. It is an ingredient cost, which is what makes it comparable with a menu price. If you value your time at an hourly rate, adding it usually erases the saving against takeout, and that is a lifestyle choice rather than a calculation error.' },
      ],
      related: ['recipe-scaling-calculator', 'markup-margin-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.65,
      updatedAt: '2026-11-29',
    },
  },
];

export const FITNESS_CALCULATORS: CalculatorMeta[] = [
  {
    id: 'pace',
    slug: 'running-pace-calculator',
    name: 'Running Pace Calculator',
    shortDesc: 'Convert distance and time into pace per mile or kilometer.',
    tagline: 'Train to a pace, not a guess.',
    category: 'fitness',
    iconName: 'Flag',
    keywords: ['running pace', 'pace calculator', 'running calculator', 'pace per mile', 'pace per km', 'race pace'],
    kind: 'config',
    config: {
      fields: [
        { id: 'distanceKm', label: 'Distance', type: 'number', defaultValue: 10, min: 0.1, suffix: 'km' },
        { id: 'timeMin', label: 'Time (minutes)', type: 'number', defaultValue: 55, min: 1, suffix: 'min' },
        { id: 'timeSec', label: 'Time (seconds)', type: 'number', defaultValue: 0, min: 0, max: 59, suffix: 'sec' },
      ],
      results: [
        { label: 'Pace', formulaCode: '(timeMin + timeSec / 60) / distanceKm', suffix: 'min/km', accent: true },
        { label: 'Pace per Mile', formulaCode: '((timeMin + timeSec / 60) / distanceKm) * 1.609344', suffix: 'min/mi' },
        { label: 'Average Speed', formulaCode: 'distanceKm / ((timeMin + timeSec / 60) / 60)', suffix: 'km/h' },
      ],
      formulaDescription: 'Pace = Total Minutes / Distance; Speed = Distance / Hours',
      tips: [
        'To convert min/km to min/mile, multiply by 1.609344.',
        'Split every 5 km by taking one-fifth of your total time.',
        'Pace is shown in decimal minutes — 5.5 means 5 minutes 30 seconds.',
      ],
    },
    content: {
      tables: [
        {
          caption: 'Pace and speed for common race distances',
          columns: ['Distance (km)', 'Time', 'Pace (min/km)', 'Pace (min/mi)', 'Speed (km/h)'],
          rows: [
            ['10', '55:00', '5.50', '8.85', '10.91'],
            ['21.0975', '90:00', '4.27', '6.87', '14.06'],
            ['5', '25:00', '5.00', '8.05', '12.00'],
            ['42.195', '210:30', '4.99', '8.03', '12.03'],
          ],
          note: 'Pace is total minutes ÷ distance, miles multiply that by 1.609344, and speed is distance ÷ hours — the three results the tool reports. A half marathon in 90 minutes is 4.27 min/km, which is faster than the 5.50 min/km of a 55-minute 10 km even though the total time is longer.',
        },
      ],
      intro:
        'The Running Pace Calculator converts a distance and a finish time into pace per kilometre, the same pace per mile, and average speed. All three describe one run, but they answer different questions: pace is what you hold in a session, per-mile pace is what a race plan written in miles needs, and speed is the figure that compares across distances.',
      howItWorks:
        'Total time is converted to minutes — 55 minutes 30 seconds becomes 55.5 — and divided by the distance in kilometres to give minutes per kilometre. Multiplying that by 1.609344, the exact number of kilometres in a mile, gives minutes per mile, which is a larger number because a mile is longer than a kilometre. Average speed comes from distance divided by time in hours, and it is the reciprocal of pace scaled by sixty: 5.5 min/km is 60 / 5.5 = 10.9 km/h. The outputs are decimal minutes, so 5.5 means five minutes thirty seconds rather than five minutes fifty seconds.',
      example:
        'Running 10 km in 55 minutes gives 5.5 min/km — five minutes thirty seconds — which is 8.85 min/mi, or eight minutes fifty-one seconds per mile, and an average speed of 10.9 km/h. Holding that pace for a half marathon of 21.0975 km projects to 116 minutes, just under two hours. At 6 min/km the same 10 km takes 60 minutes and the speed drops to 10 km/h.',
      formulas: [
        {
          label: 'Running Pace',
          expression: 'Pace = Total Minutes / Distance',
          note: 'Speed = Distance / Time in hours; per-mile pace = pace × 1.609344.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Pace',
          explanation:
            'Minutes per kilometre in decimal form, the number you hold during a run or race.',
        },
        {
          resultLabel: 'Pace per Mile',
          explanation:
            'The same effort expressed in minutes per mile, for race plans and treadmills that use miles.',
        },
        {
          resultLabel: 'Average Speed',
          explanation:
            'Distance divided by total time in hours, useful for comparing runs of different lengths.',
        },
      ],
      workflowLinks: [
        { slug: 'calories-burned-calculator', step: 'Estimate the burn of a run at this pace.' },
        { slug: 'target-heart-rate-calculator', step: 'Match the pace to a training heart-rate zone.' },
        { slug: 'steps-to-miles-calculator', step: 'Compare daily step counts against the distance covered.' },
      ],
      faqs: [
        { q: 'How do I calculate my running pace?', a: 'Divide your total minutes by the distance in kilometres. A 55-minute 10 km run is 5.5 min/km, which reads as 5:30. If your time has seconds, convert them first — 55:30 is 55.5 minutes, not 55.3.' },
        { q: 'What is a good running pace?', a: 'It depends on experience and distance. Beginners often run 7-8 min/km, recreational runners settle around 5-6 min/km, and competitive club runners hold 3.5-4.5 min/km for races. Pace also slows as distance grows, so a 5K pace is not a marathon pace.' },
        { q: 'How do I convert min/km to min/mile?', a: 'Multiply by 1.609344. A 5:30 min/km pace becomes 8.85 min/mi, which is 8:51 per mile. Going the other way, divide by the same factor — the mile figure is always the larger number because a mile is longer.' },
        { q: 'Why is pace shown as a decimal?', a: 'Because it is arithmetic on minutes. 5.5 min/km converts directly to speed and to per-mile pace; presenting 5:30 would need conversion back before any calculation. Read the decimal part as a fraction of a minute: 0.5 is 30 seconds, 0.25 is 15 seconds.' },
        { q: 'Does this account for elevation or wind?', a: 'No. It assumes a flat, still course at an even effort. Hills and headwinds slow pace noticeably, and a hilly course can cost 20-30 seconds per kilometre even at the same effort, so compare like with like.' },
      ],
      related: ['calories-burned-calculator', 'target-heart-rate-calculator', 'one-rep-max-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.65,
      updatedAt: '2026-12-03',
    },
  },
  {
    id: 'one-rep-max',
    slug: 'one-rep-max-calculator',
    name: 'One Rep Max Calculator',
    shortDesc: 'Estimate your one-rep max from a lighter lifting set.',
    tagline: 'Train with percentages of a real target.',
    category: 'fitness',
    iconName: 'Dumbbell',
    keywords: ['one rep max', '1rm', '1 rep max calculator', 'strength calculator', 'max lift', 'training percentage'],
    kind: 'config',
    config: {
      fields: [
        { id: 'weightLbs', label: 'Weight Lifted', type: 'number', defaultValue: 135, min: 1, suffix: 'lbs' },
        { id: 'reps', label: 'Repetitions', type: 'number', defaultValue: 8, min: 1, max: 12 },
      ],
      results: [
        { label: 'Estimated 1 Rep Max', formulaCode: 'reps === 1 ? weightLbs : weightLbs * (1 + reps / 30)', suffix: 'lbs', accent: true },
        { label: 'Estimated Max (kg)', formulaCode: '(reps === 1 ? weightLbs : weightLbs * (1 + reps / 30)) * 0.453592', suffix: 'kg' },
        { label: '90% Training Weight', formulaCode: '(reps === 1 ? weightLbs : weightLbs * (1 + reps / 30)) * 0.9', suffix: 'lbs' },
        { label: '80% Training Weight', formulaCode: '(reps === 1 ? weightLbs : weightLbs * (1 + reps / 30)) * 0.8', suffix: 'lbs' },
        { label: '70% Training Weight', formulaCode: '(reps === 1 ? weightLbs : weightLbs * (1 + reps / 30)) * 0.7', suffix: 'lbs' },
      ],
      formulaDescription: 'Epley: 1RM = Weight x (1 + Reps / 30)',
      tips: [
        'The Epley formula is most accurate for sets of 1-10 reps.',
        'Train with 70-85% of your 1RM for strength building.',
        'Enter a set taken close to failure — a comfortable set underestimates your max.'
      ],
    },
    content: {
      intro:
        'The One Rep Max Calculator estimates the heaviest weight you could lift once, from a set you have already completed at a lighter load. It also converts that estimate to kilograms and reports 90%, 80% and 70% training weights, which is what most programming actually needs — the max itself is rarely lifted.',
      howItWorks:
        'The Epley formula multiplies the weight lifted by one plus the reps divided by thirty. Each extra rep adds about 3.3% to the estimate, reflecting that a set taken to near-failure implies more strength than the weight alone suggests. A single rep is returned unchanged, because no extrapolation is needed when the set already is a max. The percentage weights are the estimated max multiplied by 0.9, 0.8 and 0.7, giving the loads for heavy triples, strength sets and higher-volume work respectively. The estimate is only as good as the set you feed it: a set stopped well short of failure will understate the max.',
      example:
        'Lifting 135 lb for 8 reps gives 135 × (1 + 8/30) = 171 lb, which is 77.6 kg. The same estimate gives a 90% weight of 154 lb, 80% of 137 lb and 70% of 120 lb. Taking that same 135 lb for only 3 reps instead yields 148.5 lb, so the rep count moves the estimate a long way — which is why recording sets honestly matters more than the formula.',
      formulas: [
        {
          label: 'Estimated One Rep Max',
          expression: '1RM = Weight × (1 + Reps / 30)',
          note: 'The Epley formula, most accurate for 1–10 reps.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Estimated 1 Rep Max',
          explanation:
            'Your projected single-rep maximum derived from the set you completed, used to set training loads.',
        },
        {
          resultLabel: 'Estimated Max (kg)',
          explanation:
            'The same estimate converted to kilograms, for gyms and programmes that load in metric.',
        },
        {
          resultLabel: '90% Training Weight',
          explanation:
            'A heavy working weight for sets of roughly 3-5 reps, the range most strength blocks live in.',
        },
        {
          resultLabel: '80% Training Weight',
          explanation:
            'A common working weight for strength sets, calculated as 80% of the estimated max.',
        },
        {
          resultLabel: '70% Training Weight',
          explanation:
            'A volume weight for sets of roughly 10-12 reps, useful for hypertrophy and technique work.',
        },
      ],
      workflowLinks: [
        { slug: 'protein-intake-calculator', step: 'Fuel strength training with the right protein target.' },
        { slug: 'calories-burned-calculator', step: 'Estimate the energy cost of your sessions.' },
        { slug: 'bmi-calculator', step: 'Track bodyweight alongside strength progress.' },
      ],
      faqs: [
        { q: 'What is the Epley formula?', a: 'It estimates one-rep max as weight multiplied by (1 + reps/30). It is one of the more reliable simple predictors in the 1-10 rep range, and it degrades above about 12 reps, which is why this calculator caps the rep input there.' },
        { q: 'Should I test my true 1RM?', a: 'Rarely. A true max attempt carries real injury risk and costs recovery, and the estimate is within a few per cent for most lifters. Reserve genuine max attempts for competition or a planned testing week with spotters.' },
        { q: 'What percentages should I train at?', a: 'Strength work commonly uses 70-85% of 1RM, hypertrophy around 65-80%, and power work with low reps at higher percentages. The percentage matters less than proximity to failure: 80% taken close to failure builds strength much like 90%.' },
        { q: 'Why does the estimate change with reps?', a: 'Because muscular endurance varies between lifters. Two people who both lift 135 lb differ in how many reps they can manage, and the formula infers the max from that. It is an average relationship, so a lifter with unusual endurance or a very low rep count will sit either side of it.' },
        { q: 'Is 1RM in pounds or kilograms?', a: 'The input is in pounds and both pound and kilogram estimates are shown, so you can read whichever your gym uses. The conversion is 0.453592 kg per pound, the exact definition rather than a rounded 2.2.' },
      ],
      related: ['protein-intake-calculator', 'calories-burned-calculator', 'running-pace-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.6,
      updatedAt: '2026-11-05',
    },
  },
];

export const DAILY_CALCULATORS: CalculatorMeta[] = [
  {
    id: 'tip',
    slug: 'tip-calculator',
    name: 'Tip & Bill Splitter',
    shortDesc: 'Calculate exact tip percentages and split evenly per diner with one click.',
    tagline: 'Split bills and tips fairly without awkward table math.',
    category: 'daily',
    iconName: 'Receipt',
    badge: 'Popular',
    featured: true,
    keywords: ['tip', 'tip calculator', 'bill split', 'split bill', 'gratuity', 'restaurant tip', 'split the bill'],
    kind: 'custom',
    componentId: 'TipCalculator',
    content: {
      tables: [
        {
          caption: 'Tip and split with and without rounding up',
          columns: ['Bill', 'Tip rate', 'People', 'Tip', 'Total', 'Per person', 'Effective tip'],
          rows: [
            ['$120.00', '18%', '4', '$21.60', '$141.60', '$35.40', '18.00%'],
            ['$87.50', '15%', '2', '$13.50', '$101.00', '$50.50', '15.43%'],
            ['$240.00', '20%', '6', '$48.00', '$288.00', '$48.00', '20.00%'],
            ['$65.00', '25%', '1', '$16.25', '$81.25', '$81.25', '25.00%'],
          ],
          note: 'The tip is bill × rate, and each person pays total ÷ people. The second row has round-up switched on: $87.50 plus 15% is $100.63, which rounds to $101.00, so the tip becomes $13.50 and the effective rate rises to 15.43%.',
        },
      ],
      intro:
        'The Tip & Bill Splitter adds a tip to a restaurant bill and divides the result evenly between diners, showing the per-person share of both the food and the tip. It exists because the awkward part of a shared meal is not the tip rate but the division, and doing it once in a calculator avoids the round-robin arithmetic at the table.',
      howItWorks:
        'The tip is the bill multiplied by the chosen percentage, and the grand total is bill plus tip. Dividing that total by the number of diners gives the per-person amount, and dividing the tip alone by the same number shows how much of each share is gratuity. Round-up mode raises the total to the next whole unit and recalculates the implied tip percentage, so the tip rate shown is the effective one after rounding rather than the rate you typed. Tipping is applied to the subtotal, before any sales tax, because a percentage of the tax is a tip on money the restaurant never receives.',
      example:
        'A $84.50 check at 18% has a $15.21 tip and a $99.71 total. Split between two diners that is $49.86 each, of which $7.61 is tip. Round up to $100 and the effective rate becomes 18.3% — a small nudge that produces a clean number for everyone. Change the party to four and each share drops to $24.93 with the same total tip.',
      formulas: [
        {
          label: 'Tip Amount',
          expression: 'Tip = Bill × Rate',
        },
        {
          label: 'Per Person Share',
          expression: 'Share = (Bill + Tip) / Diners',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Grand Total',
          explanation:
            'The bill plus the tip, the final amount on the check.',
        },
        {
          resultLabel: 'Per Person',
          explanation:
            'Each diner share of the grand total, split evenly across the group.',
        },
      ],
      workflowLinks: [
        { slug: 'percentage-calculator', step: 'Double-check the tip as a percentage of the bill.' },
        { slug: 'discount-sales-tax-calculator', step: 'Add sales tax to the check before tipping.' },
        { slug: 'meal-cost-calculator', step: 'Work out the cost per serving when cooking at home.' },
      ],
      faqs: [
        { q: 'How much should I tip?', a: 'In the US, 15-20% is standard for table service, with 18% the common default and 20% for very good service. In much of Europe service is included by law or custom, and 5-10% is a compliment rather than an expectation. The calculator does not assume a norm — the rate is yours to set.' },
        { q: 'Should I tip on the pre-tax or post-tax amount?', a: 'Pre-tax is the fairer base, because sales tax is a payment to the government, not the restaurant. On a bill with 8% tax the difference is small, but on a large group check it is real money, and most tipping guidance uses the subtotal.' },
        { q: 'How do I split a bill unevenly?', a: 'This tool splits evenly. For uneven shares, work out each person\u2019s food total, apply the same tip rate to each, and add the results — or use the per-person figure here as a benchmark and adjust for who ordered what.' },
        { q: 'Does it handle rounding?', a: 'Yes. Round-up raises the grand total to the next whole unit and recalculates the tip to match, so the effective percentage is shown rather than the nominal one. That is why a round-up from $99.71 to $100 reads 18.3% against an 18% setting.' },
        { q: 'Is the tip share calculated per person?', a: 'Yes, and it is the tip alone divided by the party size, not the per-person total. Seeing the two separately makes it clear how much of each share is gratitude and how much is the meal.' },
      ],
      related: ['discount-sales-tax-calculator', 'meal-cost-calculator', 'percentage-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.9,
      updatedAt: '2026-12-03',
    },
  },
  {
    id: 'fuel-cost',
    slug: 'fuel-cost-calculator',
    name: 'Fuel Cost Calculator',
    shortDesc: 'Estimate trip fuel cost from distance, mileage, and price.',
    tagline: 'Know your gas bill before you hit the road.',
    category: 'misc',
    iconName: 'Fuel',
    keywords: ['fuel cost', 'gas cost', 'trip cost', 'fuel calculator', 'gas money', 'mpg cost'],
    kind: 'config',
    config: {
      fields: [
        { id: 'distanceMiles', label: 'Trip Distance', type: 'number', defaultValue: 300, min: 0, suffix: 'mi' },
        { id: 'mpg', label: 'Vehicle Fuel Efficiency', type: 'number', defaultValue: 30, min: 1, suffix: 'mpg' },
        { id: 'pricePerGallon', label: 'Fuel Price', type: 'number', defaultValue: 3.5, min: 0, prefix: '$', suffix: '/gal' },
      ],
      results: [
        { label: 'Gallons Needed', formulaCode: 'distanceMiles / mpg', suffix: 'gal' },
        { label: 'Total Fuel Cost', formulaCode: 'distanceMiles / mpg * pricePerGallon', prefix: '$', accent: true },
        { label: 'Cost per Mile', formulaCode: 'pricePerGallon / mpg', prefix: '$' },
      ],
      formulaDescription: 'Cost = Distance / Efficiency x Price',
      tips: [
        'Highway driving usually beats city mileage, so adjust for your route.',
        'Cost per mile = Price / Efficiency.',
        'Enter a round-trip distance if you need the cost of both directions.',
      ],
    },
    content: {
      tables: [
        {
          caption: 'Fuel cost at $3.50 a gallon',
          columns: ['Distance (mi)', 'MPG', 'Gallons', 'Cost', 'Cost per mile'],
          rows: [
            ['100', '30', '3.33', '$11.67', '$0.117'],
            ['300', '30', '10.00', '$35.00', '$0.117'],
            ['300', '20', '15.00', '$52.50', '$0.175'],
            ['500', '25', '20.00', '$70.00', '$0.140'],
          ],
          note: 'Gallons are distance ÷ MPG and cost multiplies that by the pump price, so cost per mile is simply price ÷ MPG and does not depend on trip length. Dropping from 30 to 20 mpg on the same 300-mile trip adds $17.50.',
        },
      ],
      intro:
        'The Fuel Cost Calculator turns a trip distance, a vehicle efficiency and a pump price into the fuel bill for the journey. It also shows the gallons the trip consumes and the cost per mile, which is the figure worth comparing between two cars or two routes.',
      howItWorks:
        'Distance divided by miles per gallon gives the gallons burned; multiplying by the price per gallon gives the cost. Dividing the price by the efficiency instead gives cost per mile, which stays the same regardless of trip length — so a 300-mile trip costs ten times a 30-mile one at the same rate. Efficiency is assumed to be a US-gallon mpg figure and the price a price per US gallon.',
      example:
        'A 300-mile trip in a 30 mpg car at $3.50 per gallon: 300 / 30 = 10 gallons, costing 10 x $3.50 = $35, or about $0.117 a mile. The same trip in a 20 mpg car burns 15 gallons and costs $52.50, while a 45 mpg car needs 6.67 gallons and costs $23.33.',
      formulas: [
        {
          label: 'Gallons Needed',
          expression: 'Gallons = Distance / Efficiency',
        },
        {
          label: 'Total Fuel Cost',
          expression: 'Cost = Gallons × Price per Gallon',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Gallons Needed',
          explanation:
            'The fuel your trip will consume, distance divided by vehicle efficiency.',
        },
        {
          resultLabel: 'Total Fuel Cost',
          explanation:
            'The trip gas bill, gallons multiplied by the pump price.',
        },
        {
          resultLabel: 'Cost per Mile',
          explanation:
            'The price of one mile at this efficiency and fuel price. Handy for comparing vehicles, because it does not depend on trip length.',
        },
      ],
      workflowLinks: [
        { slug: 'currency-converter', step: 'Convert fuel prices across currencies on cross-border trips.' },
        { slug: 'speed-converter', step: 'Convert distances and speeds between unit systems.' },
        { slug: 'daily-commute-cost-calculator', step: 'Turn a single trip into a monthly commuting cost.' },
      ],
      faqs: [
        { q: 'How do I calculate fuel cost for a trip?', a: 'Divide the distance by your miles per gallon to get gallons, then multiply by the fuel price. A 300-mile trip at 30 mpg uses 10 gallons, which costs $35 at $3.50 a gallon.' },
        { q: 'How do I find my car mpg?', a: 'Fill the tank, reset the trip meter, and at the next fill-up divide the miles driven by the gallons it took to refill. That measured figure is more reliable than the dashboard estimate, especially for mostly city driving.' },
        { q: 'Can I use litres and kilometres?', a: 'Not directly — this calculator assumes miles and US gallons. Convert the distance to miles and the fuel to US gallons first, or use a litre-per-100km calculator, which divides consumption in the opposite direction.' },
        { q: 'Is a US gallon the same as an imperial gallon?', a: 'No. A US gallon is 3.785 litres and an imperial gallon is 4.546 litres, about 20% larger. A car quoted at 40 mpg (US) is roughly 48 mpg (imperial), so mixing the two makes the cost look wrong.' },
        { q: 'Why is the real cost usually higher?', a: 'Because the estimate assumes the rated efficiency is achieved. Cold starts, air conditioning, roof racks, tyre pressure, traffic and a heavy load all lower real-world mpg, so treat the result as a best case for the route you described.' },
      ],
      related: ['electricity-cost-calculator', 'speed-converter', 'currency-converter'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.7,
      updatedAt: '2026-11-29',
      title: 'Fuel Cost Calculator - Trip & Cost Per Mile',
      description: 'Work out what a journey costs in fuel from the distance, the vehicle efficiency and the pump price, and see the cost per mile and per kilometre.',
    },
  },
  {
    id: 'electricity-cost',
    slug: 'electricity-cost-calculator',
    name: 'Electricity Cost Calculator',
    shortDesc: 'Estimate appliance running costs from wattage and usage.',
    tagline: 'Find the appliances eating your electric bill.',
    category: 'misc',
    iconName: 'Plug',
    keywords: ['electricity cost', 'appliance cost', 'kwh calculator', 'power cost', 'energy cost', 'electric bill'],
    kind: 'config',
    config: {
      fields: [
        { id: 'watts', label: 'Appliance Wattage', type: 'number', defaultValue: 1200, min: 0, suffix: 'W' },
        { id: 'hoursPerDay', label: 'Hours Used per Day', type: 'number', defaultValue: 2, min: 0, suffix: 'hrs' },
        { id: 'daysPerMonth', label: 'Days per Month', type: 'number', defaultValue: 30, min: 1, suffix: 'days' },
        { id: 'ratePerKwh', label: 'Electricity Rate', type: 'number', defaultValue: 0.16, min: 0, prefix: '$', suffix: '/kWh' },
      ],
      results: [
        { label: 'Energy Used', formulaCode: 'watts / 1000 * hoursPerDay * daysPerMonth', suffix: 'kWh' },
        { label: 'Monthly Cost', formulaCode: 'watts / 1000 * hoursPerDay * daysPerMonth * ratePerKwh', prefix: '$', accent: true },
        { label: 'Yearly Cost', formulaCode: 'watts / 1000 * hoursPerDay * daysPerMonth * ratePerKwh * 12', prefix: '$' },
      ],
      formulaDescription: 'Cost = (Watts / 1000) x Hours x Days x Rate',
      tips: [
        'Find wattage on the appliance label or in its manual.',
        'Standby power, from TVs and chargers, adds up across the home.',
        'Heating and cooling appliances usually dominate the bill — check those first.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Monthly and annual cost at $0.16 per kWh',
          columns: ['Wattage', 'Hours/day', 'kWh/month', 'Monthly cost', 'Yearly cost'],
          rows: [
            ['100', '5', '15.00', '$2.40', '$28.80'],
            ['1,200', '2', '72.00', '$11.52', '$138.24'],
            ['2,000', '4', '240.00', '$38.40', '$460.80'],
            ['60', '24', '43.20', '$6.91', '$82.94'],
          ],
          note: 'Energy is watts ÷ 1,000 × hours × days, and cost multiplies by the rate — the formula the calculator applies. A small 60 W device left on all day uses more than a 1,200 W heater run for two hours, which is why duty cycle matters more than the rating on the label.',
        },
      ],
      intro:
        'The Electricity Cost Calculator turns an appliance\\u2019s wattage and usage pattern into kilowatt-hours and money per month and per year. A single electricity bill tells you the total; this tells you which device is responsible for it, which is the only version of the number you can act on.',
      howItWorks:
        'Watts divided by 1,000 gives kilowatts, multiplied by hours per day and days per month gives monthly kilowatt-hours, and multiplying by your rate per kWh gives the cost. Extending that across twelve months gives the annual figure, which is usually the more revealing number: a device costing $11 a month reads as a rounding error, while $138 a year does not. The calculation assumes the appliance draws its rated wattage continuously while on, which overstates devices that cycle — a fridge compressor, for instance, runs perhaps a third of the time, so its rated draw should be scaled down.',
      example:
        'A 1,200 W space heater running 2 hours a day for 30 days at $0.16/kWh uses 1.2 × 2 × 30 = 72 kWh and costs $11.52 a month, or $138.24 a year. A 60 W fan used 8 hours a day comes to 14.4 kWh and $2.30 a month, while a 2,000 W clothes dryer run 3 hours a week is roughly 26 kWh and $4.16 a month. The heater, at six times the wattage for half the hours, still costs five times as much.',
      formulas: [
        {
          label: 'Energy Used',
          expression: 'kWh = Watts / 1,000 × Hours × Days',
        },
        {
          label: 'Monthly Cost',
          expression: 'Cost = kWh × Rate per kWh',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Energy Used',
          explanation:
            'The appliance consumption in kilowatt-hours over the month.',
        },
        {
          resultLabel: 'Monthly Cost',
          explanation:
            'That energy converted to money using your electricity rate.',
        },
        {
          resultLabel: 'Yearly Cost',
          explanation:
            'The same usage projected across twelve months, which makes small monthly savings visible.',
        },
      ],
      workflowLinks: [
        { slug: 'fuel-cost-calculator', step: 'Compare energy costs across transport and home use.' },
        { slug: 'hourly-to-annual-salary-calculator', step: 'Weigh appliance costs against your income.' },
        { slug: 'emergency-fund-calculator', step: 'Budget for the bill that arrives every month.' },
      ],
      faqs: [
        { q: 'How do I find an appliance wattage?', a: 'Check the label plate on the back or bottom of the device, or look for a "W" rating. Many manuals list typical wattage too. If only amps and volts are given, multiply them — a 10 A appliance on 120 V draws about 1,200 W.' },
        { q: 'What is a kilowatt-hour?', a: 'A kilowatt-hour is 1,000 watts used for one hour, which is the unit utilities bill in. A 1,000 W appliance run for an hour uses one; a 100 W appliance run for ten hours uses the same amount.' },
        { q: 'How do I find my electricity rate?', a: 'It appears on your electric bill as cents or dollars per kWh, often split into supply and delivery charges that you sum. Rates vary widely by region, so use your own figure rather than a national average.' },
        { q: 'Why does the estimate not match my bill?', a: 'Because rated wattage is a maximum, not a constant. Appliances that cycle — fridges, ovens, heaters with thermostats — draw less on average than their label suggests. Devices on standby also use power without appearing to be on at all.' },
        { q: 'What uses the most electricity at home?', a: 'Usually heating and cooling, then water heating, then refrigeration. Electronics are individually small but numerous, and standby draw across a house can add up to a meaningful slice of the bill over a year.' },
      ],
      related: ['fuel-cost-calculator', 'emergency-fund-calculator', 'hourly-to-annual-salary-calculator', 'eskom-tariff-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.7,
      updatedAt: '2026-12-03',
    },
  },
  {
    id: 'parking-cost',
    slug: 'parking-cost-calculator',
    name: 'Parking Cost Calculator',
    shortDesc: 'Estimate the total cost of parking for a trip.',
    tagline: 'Know your parking bill.',
    category: 'daily',
    iconName: 'Car',
    keywords: ['parking cost', 'parking calculator', 'how much does parking cost', 'parking fee'],
    kind: 'config',
    config: {
      fields: [
        { id: 'hourlyRate', label: 'Hourly Rate ($)', type: 'number', defaultValue: 3, min: 0, step: 0.5 },
        { id: 'dailyRate', label: 'Daily Rate ($)', type: 'number', defaultValue: 15, min: 0 },
        { id: 'hours', label: 'Hours', type: 'number', defaultValue: 8, min: 1, max: 168 }
      ],
      results: [
        { label: 'Total Cost', formulaCode: 'Math.min(hourlyRate*hours, dailyRate*Math.ceil(hours/24))', suffix: '$', accent: true },
        { label: 'Days', formulaCode: 'Math.ceil(hours/24)' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'Compare hourly vs daily rates. Parking garages often have a daily maximum.',
        'Off-street parking is usually cheaper than on-street meters.',
        'A stay that touches two calendar days is charged two day passes.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Hourly against daily-rate parking at $3 an hour and $15 a day',
          columns: ['Hours parked', 'Total cost'],
          rows: [
            ['1', '$3'],
            ['2', '$6'],
            ['4', '$12'],
            ['6', '$15'],
            ['8', '$15'],
            ['24', '$15'],
            ['48', '$30'],
          ],
          note: 'The calculator charges the lower of the hourly total and the daily maximum, which is why six hours costs the same as eight. Every 24-hour block counts as a new day, so a 48-hour stay is charged two day passes.',
        },
      ],
      intro: 'The Parking Cost Calculator estimates what a stay will cost when a car park charges both an hourly rate and a daily maximum. It charges whichever is cheaper, so a long day at an hourly meter never costs more than the daily cap.',
      howItWorks: 'The hourly total is the hourly rate multiplied by the hours parked. The day-pass total is the daily rate multiplied by the number of calendar days the stay touches, rounded up. The calculator charges the lower of the two, which is how a daily maximum behaves in practice. The days figure shows how many day passes are being counted.',
      example: 'Eight hours at $3 an hour would be $24, but with a $15 daily maximum the charge is $15. A 30-hour stay spans two days, so the day-pass total is $30 against $90 hourly, and $30 is charged instead.',
      formulas: [{ label: 'Cost', expression: 'Cost = min(Hourly x Hours, Daily x ceil(Hours / 24))' }],
      resultExplanations: [
        { resultLabel: 'Total Cost', explanation: 'The parking fee, using whichever rate (hourly or daily) is cheaper.' },
        { resultLabel: 'Days', explanation: 'The number of day passes the stay touches, rounded up.' }
      ],
      workflowLinks: [
        { slug: 'budget-calculator', step: 'Add parking costs to your travel budget.' },
        { slug: 'fuel-cost-calculator', step: 'Pair with fuel costs for total trip expenses.' }
      ],
      faqs: [
        { q: 'How accurate is this estimate?', a: 'It depends on the actual rates at your parking location. Use it as a planning tool and check the sign at the entrance.' },
        { q: 'Does it include taxes?', a: 'No. Enter the total rate including any taxes or fees for an accurate estimate.' },
        { q: 'What if the car park rounds to the next hour?', a: 'The hourly figure here is linear, while most real meters round up to the next hour or part-hour. Enter the number of hours you will actually be billed for.' },
        { q: 'Can I use this for monthly parking?', a: 'Not directly. Monthly permits are usually a flat fee, so compare that fee with the daily-rate estimate for the days you actually park.' }
      ],
      related: ['budget-calculator', 'fuel-cost-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.7, updatedAt: '2026-11-29', title: 'Parking Cost Calculator - Hourly & Daily Rates', description: 'Work out what a car park costs for a stay when it charges an hourly rate and a daily maximum, with the cheapest way to pay worked out.' },
  },
  {
    id: 'pet-food',
    slug: 'pet-food-calculator',
    name: 'Pet Food Cost Calculator',
    shortDesc: 'Estimate monthly pet food costs.',
    tagline: 'Budget for your furry friend.',
    category: 'daily',
    iconName: 'Heart',
    keywords: ['pet food cost', 'pet food calculator', 'monthly pet cost', 'dog food cost'],
    kind: 'config',
    config: {
      fields: [
        { id: 'bagCost', label: 'Cost per Bag ($)', type: 'number', defaultValue: 45, min: 0 },
        { id: 'weeksPerBag', label: 'Weeks per Bag', type: 'number', defaultValue: 6, min: 0.5, step: 0.5 }
      ],
      results: [
        { label: 'Weekly Cost', formulaCode: 'bagCost / weeksPerBag', suffix: '$/wk' },
        { label: 'Monthly Cost', formulaCode: 'bagCost * 52 / weeksPerBag / 12', suffix: '$/mo', accent: true },
        { label: 'Annual Cost', formulaCode: 'bagCost * 52 / weeksPerBag', suffix: '$/yr' }
      ],
      formulaDescription: 'Weekly cost = bag price / weeks per bag; monthly cost = weekly cost x 52 / 12; annual cost = weekly cost x 52.',
      tips: [
        'Compare the cost per week rather than the price of the bag alone.',
        'A larger bag can cost more upfront but less per week if it lasts proportionally longer.',
        'Treats, supplements and other food purchases are not included unless you add them separately.'
      ],
    },
    content: {
      intro: 'The Pet Food Cost Calculator estimates the weekly, monthly and annual cost of packaged pet food from the price of a bag and the number of weeks it lasts. Use it to compare different bag sizes on a consistent cost-per-week basis for dogs, cats or other pets.',
      howItWorks: 'Divide the bag price by the number of weeks it lasts to get weekly cost. Multiply the weekly figure by 52 / 12 for an average monthly estimate, and by 52 for the annual estimate. Using 52 weeks divided by 12 months keeps the monthly and annual figures consistent.',
      example: 'A $45 bag lasting six weeks costs $7.50 per week. That is about $32.50 per average month ($7.50 x 52 / 12) and $390 per year ($7.50 x 52). A $60 bag lasting eight weeks also costs $7.50 per week, so the two bags have the same ongoing food cost despite different upfront prices.',
      formulas: [
        { label: 'Weekly cost', expression: 'Bag price / weeks per bag' },
        { label: 'Monthly cost', expression: 'Weekly cost x 52 / 12' },
        { label: 'Annual cost', expression: 'Weekly cost x 52' }
      ],
      resultExplanations: [
        { resultLabel: 'Weekly Cost', explanation: 'The bag price divided by the number of weeks it lasts.' },
        { resultLabel: 'Monthly Cost', explanation: 'The weekly cost multiplied by 52 and divided by 12, giving an average month.' },
        { resultLabel: 'Annual Cost', explanation: 'The weekly cost multiplied by 52 weeks.' }
      ],
      workflowLinks: [
        { slug: 'budget-calculator', step: 'Include pet costs in your household budget.' },
        { slug: 'savings-goal-calculator', step: 'Save for annual pet expenses.' }
      ],
      faqs: [
        { q: 'How much should I budget for pet food?', a: 'There is no single figure: a small cat and a large dog differ several fold. Use the price of the bag you actually buy and how many weeks it lasts, rather than an average.' },
        { q: 'How do I compare two bag sizes?', a: 'Divide each bag price by the weeks it lasts to get a weekly cost, then compare. The lower weekly cost is the better value, even if the bag itself costs more.' },
        { q: 'Does this include treats?', a: 'No. Treats and supplements are separate purchases, so add their costs separately if you want a broader pet-food budget.' },
        { q: 'Is expensive food worth it?', a: 'That depends on the food and the pet. If a costly bag lasts proportionally longer, the weekly cost may be similar, so compare on weekly cost before deciding.' },
        { q: 'How many weeks does a bag actually last?', a: 'Count from the day you open it to the day you replace it, not from the label. A bag sold as a "month" of food may last three weeks in a large dog, and a 12 kg bag may run five weeks in a small one. Measure one bag once and the estimate stays useful for as long as the feeding amount is unchanged.' },
        { q: 'Does bag size change the cost per week?', a: 'Sometimes, but not automatically. A larger bag can be cheaper per kilogram yet cost the same per week if the food is richer and fed in smaller amounts. The only fair comparison is price divided by weeks in use, which is the column this page calculates.' }
      ],
      tables: [
        {
          caption: 'Weekly cost by bag price and how long the bag lasts',
          columns: ['Bag price', '4 weeks', '6 weeks', '8 weeks', '12 weeks'],
          rows: [
            ['$30', '$7.50', '$5.00', '$3.75', '$2.50'],
            ['$45', '$11.25', '$7.50', '$5.63', '$3.75'],
            ['$60', '$15.00', '$10.00', '$7.50', '$5.00'],
            ['$80', '$20.00', '$13.33', '$10.00', '$6.67'],
          ],
          note: 'Weekly cost = bag price / weeks per bag. Monthly cost is that figure x 4.33 and annual cost is x 52. The table is the argument for reading the label in weeks rather than kilograms: the $80 bag lasting 12 weeks costs less per week than the $30 bag lasting 4.',
        },
      ],
      related: ['budget-calculator', 'savings-goal-calculator', 'livestock-feed-calculator', 'subscription-total-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.65, updatedAt: '2026-11-27', title: 'Pet Food Cost Calculator - Weekly & Monthly Cost', description: 'Estimate weekly, monthly and annual pet food costs from a bag price and how many weeks it lasts. Compare different bag sizes using cost per week.' },
  },
  {
    id: 'screen-time-cost',
    slug: 'screen-time-cost-calculator',
    name: 'Screen Time Cost Calculator',
    shortDesc: 'Calculate what your screen time costs in electricity.',
    tagline: 'See the real cost of scrolling.',
    category: 'daily',
    iconName: 'Monitor',
    keywords: ['screen time cost', 'electricity cost', 'monitor power cost', 'screen energy cost'],
    kind: 'config',
    config: {
      fields: [
        { id: 'watts', label: 'Device Wattage (W)', type: 'number', defaultValue: 40, min: 1, max: 500 },
        { id: 'hoursPerDay', label: 'Hours per Day', type: 'number', defaultValue: 8, min: 0.5, max: 24, step: 0.5 },
        { id: 'ratePerKwh', label: 'Electricity Rate ($/kWh)', type: 'number', defaultValue: 0.15, min: 0, step: 0.01 }
      ],
      results: [
        { label: 'Daily Cost', formulaCode: 'watts*hoursPerDay*ratePerKwh/1000', suffix: '$', accent: true },
        { label: 'Monthly Cost', formulaCode: 'watts*hoursPerDay*ratePerKwh/1000*30', suffix: '$' },
        { label: 'Annual Cost', formulaCode: 'watts*hoursPerDay*ratePerKwh/1000*365', suffix: '$' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'LED monitors use 20-40W. Older LCD panels use 40-60W.',
        'Sleep mode uses 1-5W. Turn the display off when it is not in use.',
        'The wattage on the power brick is a maximum, not what the screen draws at normal brightness.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Electricity cost at $0.15 per kWh for 8 hours a day',
          columns: ['Device wattage', 'Daily', 'Monthly', 'Annual'],
          rows: [
            ['40 W', '$0.048', '$1.44', '$17.52'],
            ['60 W', '$0.072', '$2.16', '$26.28'],
            ['100 W', '$0.120', '$3.60', '$43.80'],
          ],
          note: 'Cost is watts × hours × rate ÷ 1,000, then scaled by 30 days or 365 — exactly what the calculator computes. A monitor rated at 100 W on the power brick usually draws less at normal brightness, so treat the result as an upper bound.',
        },
      ],
      intro: 'The Screen Time Cost Calculator converts a display wattage and daily viewing hours into the electricity it costs per day, month and year. A monitor is a small, constant load, so the daily figure looks trivial while the annual number is the one worth checking against your bill.',
      howItWorks: 'Watts multiplied by hours gives watt-hours per day, and dividing by 1,000 converts that to kilowatt-hours — the unit your electricity bill actually uses. Multiplying by the price per kWh gives the daily cost, and stretching it over 30 days or 365 days gives the monthly and annual figures. Nothing is added for the computer driving the screen, which is a separate and usually larger load.',
      example: 'A 40 W monitor for 8 hours a day at $0.15 per kWh: 40 x 8 = 320 Wh, or 0.32 kWh, costing $0.048 a day. That is about $1.44 a month and $17.52 a year. A 150 W television watched for 4 hours a day costs $0.09 a day, roughly $32.85 a year.',
      formulas: [{ label: 'Cost', expression: 'kWh = Watts x Hours / 1000; cost = kWh x rate' }],
      resultExplanations: [
        { resultLabel: 'Daily Cost', explanation: 'Electricity cost for one day at the hours entered.' },
        { resultLabel: 'Monthly Cost', explanation: 'The daily cost extended over a 30-day month.' },
        { resultLabel: 'Annual Cost', explanation: 'The daily cost extended over 365 days, assuming the same daily use all year.' }
      ],
      workflowLinks: [
        { slug: 'budget-calculator', step: 'Add electricity costs to your monthly budget.' },
        { slug: 'fuel-cost-calculator', step: 'Compare energy costs across devices and trips.' }
      ],
      faqs: [
        { q: 'How do I find my monitor wattage?', a: 'Check the label on the back or the manufacturer specifications. Most desktop monitors are rated between 20 W and 60 W, and the rating is usually a maximum at full brightness.' },
        { q: 'Does this include the computer?', a: 'No. Only the display is counted. A desktop tower typically draws 150-400 W under load and a laptop 30-70 W, so add that separately for the true cost of a session.' },
        { q: 'What is the average electricity rate?', a: 'US residential rates average roughly $0.15-0.18 per kWh and vary widely by state and tariff. Use the rate printed on your own bill rather than an average for a usable estimate.' },
        { q: 'Why is the daily cost so small?', a: 'Because one screen draws only a few hundred watts. The annual figure is the useful one: $17.52 for the example monitor, which is a real line item once several screens and a desktop are added together.' }
      ],
      related: ['budget-calculator', 'fuel-cost-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.7, updatedAt: '2026-11-29', title: 'Screen Time Cost Calculator - Electricity Cost', description: 'Convert a display wattage and your daily viewing hours into the electricity it costs per day, per month and per year, at your own tariff.' },
  },
  {
    id: 'subscription-total',
    slug: 'subscription-total-calculator',
    name: 'Subscription Total Calculator',
    shortDesc: 'Add up all your monthly subscriptions.',
    tagline: 'See what you actually pay.',
    category: 'daily',
    iconName: 'CreditCard',
    keywords: ['subscription total', 'monthly subscriptions', 'subscription cost', 'recurring charges'],
    kind: 'config',
    config: {
      fields: [
        { id: 'sub1', label: 'Subscription 1 ($/mo)', type: 'number', defaultValue: 15, min: 0 },
        { id: 'sub2', label: 'Subscription 2 ($/mo)', type: 'number', defaultValue: 10, min: 0 },
        { id: 'sub3', label: 'Subscription 3 ($/mo)', type: 'number', defaultValue: 3, min: 0 },
        { id: 'sub4', label: 'Subscription 4 ($/mo)', type: 'number', defaultValue: 0, min: 0 },
        { id: 'sub5', label: 'Subscription 5 ($/mo)', type: 'number', defaultValue: 0, min: 0 }
      ],
      results: [
        { label: 'Monthly Total', formulaCode: 'sub1+sub2+sub3+sub4+sub5', suffix: '$/mo', accent: true },
        { label: 'Weekly Average', formulaCode: '(sub1+sub2+sub3+sub4+sub5)*12/52', suffix: '$/wk' },
        { label: 'Annual Total', formulaCode: '(sub1+sub2+sub3+sub4+sub5)*12', suffix: '$/yr' }
      ],
      formulaDescription: 'Monthly total = sum of monthly subscription amounts; weekly average = annual total / 52; annual total = monthly total x 12.',
      tips: [
        'Convert annual plans to a monthly equivalent by dividing the annual price by 12.',
        'Convert weekly plans to a monthly equivalent by multiplying the weekly price by 52 and dividing by 12.',
        'Review recurring charges against recent bank or card statements before cancelling anything.'
      ],
    },
    content: {
      intro: 'Use the Subscription Total Calculator when calculating the total cost of recurring service fees. Add up to five subscription costs entered as monthly amounts to see the combined monthly bill, an average weekly cost based on 52 weeks per year, and the full-year total.',
      howItWorks: 'Enter each service as a monthly equivalent. Add a monthly price directly; divide an annual price by 12; or multiply a weekly price by 52 and divide by 12. The calculator sums the five monthly equivalents, multiplies the result by 12 for the annual total, and divides the annual total by 52 for an average weekly figure. Leave unused slots at zero. The weekly result is an annualised average, not a promise that a provider bills weekly.',
      example: 'For example, Netflix at $15, Spotify at $10 and iCloud at $3 per month total $28 per month. That is $336 per year and about $6.46 per week when the annual cost is divided by 52. A $120-a-year service is entered as $10 per month, bringing the monthly total to $38 and the annual total to $456.',
      formulas: [
        { label: 'Monthly total', expression: 'Monthly = sum of the five monthly-equivalent inputs' },
        { label: 'Weekly average', expression: 'Weekly = (monthly x 12) / 52' },
        { label: 'Annual total', expression: 'Annual = monthly x 12' }
      ],
      resultExplanations: [
        { resultLabel: 'Monthly Total', explanation: 'The combined monthly charge across all filled slots.' },
        { resultLabel: 'Weekly Average', explanation: 'The annualised cost divided by 52. It is an average for comparison and budgeting, even when providers charge monthly or annually.' },
        { resultLabel: 'Annual Total', explanation: 'The sum of the monthly equivalents multiplied by 12, assuming each subscription runs for a full year.' }
      ],
      workflowLinks: [
        { slug: 'budget-calculator', step: 'Include subscriptions in your monthly budget.' },
        { slug: 'savings-goal-calculator', step: 'Redirect cancelled subscriptions to savings.' }
      ],
      faqs: [
        { q: 'How do I find all my subscriptions?', a: 'Search your bank and card statements for the same merchant appearing every month. The recurring pattern is easier to spot across three months of statements than in a single month.' },
        { q: 'How do I enter an annual or weekly plan?', a: 'Convert every charge to a monthly equivalent first. Divide an annual price by 12. For a weekly price, multiply by 52 and divide by 12. This keeps the comparison consistent.' },
        { q: 'What does the weekly average mean?', a: 'It is the annual total divided by 52. It helps compare recurring costs but does not mean the provider charges you every week.' },
        { q: 'Can I track more than five subscriptions?', a: 'Not in one pass — the calculator has five slots. For a longer list, split it into two runs and add the monthly totals, or enter the combined monthly cost of each group.' },
        { q: 'Can I include free trials?', a: 'Add them at their post-trial price so the total already reflects what you will pay if the trial converts.' }
      ],
      tables: [
        {
          caption: 'What a monthly total becomes over 5 and 10 years',
          columns: ['Per month', 'Per year', 'Over 5 years', 'Over 10 years'],
          rows: [
            ['$10', '$120', '$600', '$1,200'],
            ['$25', '$300', '$1,500', '$3,000'],
            ['$28', '$336', '$1,680', '$3,360'],
            ['$50', '$600', '$3,000', '$6,000'],
            ['$100', '$1,200', '$6,000', '$12,000'],
          ],
          note: 'Simple multiplication, with no price increases or interest. It is deliberately the plainest possible view: the point is that a charge small enough to ignore monthly is a large enough annual figure to justify a review.',
        },
      ],
      related: ['budget-calculator', 'savings-goal-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.8, updatedAt: '2026-11-27', title: 'Subscription Total Calculator - What You Pay', description: 'Add up to five monthly subscriptions and see the yearly total, plus what that monthly figure becomes over 5 and 10 years.' },
  },
  {
    id: 'alcohol-units',
    slug: 'alcohol-units-calculator',
    name: 'Alcohol Units Calculator',
    shortDesc: 'Calculate alcohol units from drinks consumed.',
    tagline: 'Know your unit intake.',
    category: 'daily',
    iconName: 'Wine',
    keywords: ['alcohol units', 'units calculator', 'drink units', 'alcohol calculator'],
    kind: 'config',
    config: {
      fields: [
        { id: 'abv', label: 'ABV (%)', type: 'number', defaultValue: 5, min: 0, max: 100, step: 0.1 },
        { id: 'volumeMl', label: 'Volume (ml)', type: 'number', defaultValue: 568, min: 0 },
        { id: 'quantity', label: 'Number of Drinks', type: 'number', defaultValue: 1, min: 1, max: 20 }
      ],
      results: [
        { label: 'Units per Drink', formulaCode: 'abv*volumeMl/1000', suffix: 'units', accent: true },
        { label: 'Total Units', formulaCode: 'abv*volumeMl/1000*quantity', suffix: 'units' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'UK recommended limit is 14 units per week for both men and women.',
        'A standard unit is 10ml of pure alcohol.',
        'Units measure how much you drank, not how impaired you are.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'UK alcohol units in common serves',
          columns: ['Drink', 'ABV', 'Volume (ml)', 'Units'],
          rows: [
            ['Beer', '5%', '568', '2.84'],
            ['Wine', '13%', '175', '2.27'],
            ['Spirits', '40%', '25', '1.00'],
            ['Cider', '4.5%', '500', '2.25'],
          ],
          note: 'One UK unit is 10 ml of pure alcohol, so units = ABV% × millilitres ÷ 1,000 — the formula the calculator uses. A pint of 5% beer is close to three units, and the UK weekly guideline of 14 units is about six pints.',
        },
      ],
      intro: 'The Alcohol Units Calculator converts a drink strength and volume into standard alcohol units, then multiplies by how many you had. A UK unit is 10 ml of pure alcohol, so a 568 ml pint at 5% ABV works out at 2.84 units.',
      howItWorks: 'Pure alcohol in millilitres is the drink volume multiplied by ABV and divided by 100. Dividing that by 10 gives standard units, which is the same as ABV x volume / 1,000. Total units then multiply the per-drink figure by the number of drinks, so mixing different drinks means running each one separately and adding the totals.',
      example: 'A 568 ml pint at 5% ABV: 5 x 568 / 1,000 = 2.84 units per pint, and three pints total 8.52 units. A 175 ml glass of 13% wine is 2.28 units, a 25 ml shot of 40% spirits is exactly 1.0 unit, and a 330 ml bottle of 4.5% beer is 1.49 units.',
      formulas: [{ label: 'Units', expression: 'Units = ABV x Volume(ml) / 1000' }],
      resultExplanations: [
        { resultLabel: 'Units per Drink', explanation: 'The standard alcohol units in a single serving.' },
        { resultLabel: 'Total Units', explanation: 'Total units for the number of drinks consumed.' }
      ],
      workflowLinks: [
        { slug: 'calorie-deficit-calculator', step: 'Alcohol adds calories without nutrition.' },
        { slug: 'bmi-calculator', step: 'Alcohol calories contribute to weight gain.' }
      ],
      faqs: [
        { q: 'What is a standard unit?', a: 'A standard unit is 10 ml (8 g) of pure alcohol. In the UK, one unit equals a single 25 ml shot of 40% spirits.' },
        { q: 'How many units in a pint?', a: 'A pint of 5% beer has 2.84 units. A pint of 4% beer has 2.27 units.' },
        { q: 'Does this estimate blood alcohol?', a: 'No. Units measure how much alcohol you drank, not how drunk you are. Blood alcohol depends on body weight, sex, food, time and liver function, so it needs a dedicated BAC formula with those inputs.' },
        { q: 'What is the weekly limit?', a: 'UK guidelines recommend no more than 14 units per week, spread over 3 or more days. A US standard drink contains 14 g of alcohol, about 1.75 UK units.' }
      ],
      related: ['calorie-deficit-calculator', 'bmi-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.7, updatedAt: '2026-11-29' },
  },
  {
    id: 'coffee-ratio',
    slug: 'coffee-ratio-calculator',
    name: 'Coffee Ratio Calculator',
    shortDesc: 'Calculate coffee-to-water ratio for brewing.',
    tagline: 'The perfect brew ratio.',
    category: 'daily',
    iconName: 'Coffee',
    keywords: ['coffee ratio', 'coffee calculator', 'brew ratio', 'coffee water ratio'],
    kind: 'config',
    config: {
      fields: [
        { id: 'waterMl', label: 'Water (ml)', type: 'number', defaultValue: 350, min: 50 },
        { id: 'ratio', label: 'Ratio (1:X)', type: 'number', defaultValue: 16, min: 10, max: 20, step: 0.5 }
      ],
      results: [
        { label: 'Coffee Needed', formulaCode: 'waterMl/ratio', suffix: 'grams', accent: true },
        { label: 'Strength', formulaCode: '100/ratio', suffix: '%' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'Drip coffee: 1:15-1:18. French press: 1:12-1:15. Espresso: 1:2-1:3.',
        'Use a kitchen scale: a scoop of ground coffee varies by 30% or more.',
        'The ratio counts coffee and water only. It ignores the water the grounds retain.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Coffee dose for 350 ml of water',
          columns: ['Ratio (1:X)', 'Coffee (g)', 'Strength'],
          rows: [
            ['1:12', '29.2', '8.33%'],
            ['1:14', '25.0', '7.14%'],
            ['1:16', '21.9', '6.25%'],
            ['1:18', '19.4', '5.56%'],
            ['1:20', '17.5', '5.00%'],
          ],
          note: 'Coffee is water divided by the ratio, and strength is 100 divided by the ratio — the two formulas the tool applies. A 1:16 ratio sits in the drip-coffee range; French press usually runs stronger at 1:12 to 1:15.',
        },
      ],
      intro: 'The Coffee Ratio Calculator turns a brew ratio and a water volume into the weight of coffee to grind. Ratios are written as 1:X, meaning one part coffee to X parts water by weight, so 1:16 with 350 ml of water needs about 22 g of coffee.',
      howItWorks: 'Water in millilitres is treated as grams, which is accurate enough for brewing water. Dividing that weight by the X in the ratio gives the dose of coffee in grams. The strength figure is 100 divided by the same ratio: a 1:16 brew is about 6.25% coffee by weight before any water is absorbed by the grounds, which is why the brewed liquid tastes weaker than that number suggests.',
      example: '350 ml of water at 1:16: 350 / 16 = 21.9 g of coffee, with a strength reading of 6.25%. The same water at a stronger 1:12 needs 29.2 g, and at 1:18 only 19.4 g. Doubling the water to 700 ml doubles every dose.',
      formulas: [{ label: 'Ratio', expression: 'Coffee(g) = Water(ml) / X for a 1:X ratio' }],
      resultExplanations: [
        { resultLabel: 'Coffee Needed', explanation: 'Grams of coffee for the water volume you entered.' },
        { resultLabel: 'Strength', explanation: 'Coffee as a percentage of the water weight, before the grounds absorb any water.' }
      ],
      workflowLinks: [
        { slug: 'caffeine-limit-calculator', step: 'Track caffeine from your daily coffee.' },
        { slug: 'recipe-scaling-calculator', step: 'Scale the same ratio up or down for a bigger batch.' },
        { slug: 'budget-calculator', step: 'Cost out your coffee habit.' }
      ],
      faqs: [
        { q: 'What is the golden ratio for coffee?', a: 'Most specialty coffee recommends 1:15 to 1:18 coffee to water by weight. Drip sits in that range, French press runs stronger at 1:12-1:15, and espresso is a different process entirely at roughly 1:2.' },
        { q: 'Is this ratio by weight or by volume?', a: 'By weight. A tablespoon of coffee is roughly 5 g, but that varies with grind and roast, so a scale is what makes the ratio repeatable.' },
        { q: 'Why does the strength figure look high?', a: 'It measures coffee as a share of the water, not the strength of the cup. Some water stays in the grounds, and not every soluble compound is extracted, so brewed coffee is around 1.2-1.5% dissolved solids.' },
        { q: 'Does grind size matter?', a: 'It changes extraction, not the dose. Fine for espresso, medium for drip, coarse for French press. If the cup tastes sour it is usually under-extracted; bitter means over-extracted.' }
      ],
      related: ['caffeine-limit-calculator', 'budget-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.65, updatedAt: '2026-11-29', title: 'Coffee Ratio Calculator - Grams of Coffee', description: 'Turn a brew ratio and a water volume into the weight of coffee to grind, with the dose for common brew ratios and a 1:16 starting point.' },
  },
  {
    id: 'boiling-point',
    slug: 'boiling-point-calculator',
    name: 'Boiling Point Altitude Calculator',
    shortDesc: 'Find the boiling point of water at your altitude.',
    tagline: 'Water boils lower up high.',
    category: 'daily',
    iconName: 'Thermometer',
    keywords: ['boiling point', 'altitude boiling point', 'water boiling point', 'elevation boiling'],
    kind: 'config',
    config: {
      fields: [
        { id: 'elevation', label: 'Elevation (meters)', type: 'number', defaultValue: 0, min: 0, max: 9000 }
      ],
      results: [
        { label: 'Boiling Point', formulaCode: '100 - elevation/300', suffix: '°C', accent: true },
        { label: 'Fahrenheit', formulaCode: '(100 - elevation/300)*9/5+32', suffix: '°F' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'Above 3,000 m, boiled food needs noticeably longer — as a rule of thumb, add about a minute per 300 m.',
        'A pressure cooker raises the boiling point back above 100 °C, which is why it works at altitude.',
        'The 1 °C per 300 m figure is a close approximation up to about 6,000 m; above that the drop accelerates.',
      ],
    },
    content: {
      tables: [
        {
          caption: 'Boiling point by elevation, using 1 °C per 300 m',
          columns: ['Elevation (m)', 'Boiling point (°C)', 'Boiling point (°F)'],
          rows: [
            ['0', '100.00', '212.0'],
            ['500', '98.33', '209.0'],
            ['1,000', '96.67', '206.0'],
            ['1,500', '95.00', '203.0'],
            ['2,000', '93.33', '200.0'],
            ['3,000', '90.00', '194.0'],
            ['4,000', '86.67', '188.0'],
          ],
          note: 'The tool applies a straight 1 °C drop per 300 m, which is a close approximation up to about 6,000 m; the real curve steepens as pressure falls. Because water boils cooler, food cooked in it needs longer — roughly an extra minute per 300 m for boiled items.',
        },
      ],
      intro: 'The Boiling Point Altitude Calculator estimates the temperature at which water boils at a given elevation. Because atmospheric pressure falls as you climb, water boils cooler the higher you go — which is why pasta stays firm and rice stays crunchy on a mountain even after the water has been at a rolling boil.',
      howItWorks: 'The calculator uses a linear approximation: the boiling point drops about 1 °C for every 300 m of elevation, so the result is 100 − (elevation / 300) in Celsius, converted to Fahrenheit by multiplying by 9/5 and adding 32. The relationship is not truly linear, but between sea level and roughly 6,000 m the approximation holds within about half a degree, which is closer than a kitchen thermometer will resolve.',
      example: 'At sea level water boils at 100 °C. At 1,500 m the estimate is 100 − 5 = 95 °C, or 203 °F. Denver, at about 1,600 m, comes out at 94.7 °C. At 3,000 m it is 90 °C, at 5,000 m 83.3 °C, and at the summit of Everest (8,848 m) about 70.5 °C, which is well below the temperature a cup of tea is normally brewed at.',
      formulas: [{ label: 'Boiling Point', expression: 'BP(°C) = 100 - Elevation(m) / 300' }],
      resultExplanations: [
        { resultLabel: 'Boiling Point', explanation: 'The estimated temperature at which water boils at your elevation, in Celsius.' },
        { resultLabel: 'Fahrenheit', explanation: 'The same boiling point in Fahrenheit, for recipes written in °F.' }
      ],
      workflowLinks: [
        { slug: 'recipe-scaling-calculator', step: 'Adjust cooking times and quantities for altitude.' },
        { slug: 'temperature-converter', step: 'Convert between Celsius and Fahrenheit.' },
        { slug: 'caffeine-limit-calculator', step: 'Brewing temperature affects how much caffeine is extracted.' }
      ],
      faqs: [
        { q: 'How much does the boiling point drop per meter?', a: 'About 0.0033 °C per metre at low altitude, which is the 1 °C per 300 m this calculator uses. The real rate steepens with height, so the linear rule drifts by roughly half a degree at 6,000 m and rather more near the top of the troposphere.' },
        { q: 'Does this affect cooking?', a: 'Yes, and mostly for boiled and steamed food. Cooking is driven by temperature, not by how vigorously the water bubbles, so at 3,000 m a pot of water at 90 °C cooks pasta and vegetables noticeably slower than at sea level. Roasting and frying are barely affected because the oven or pan is far hotter than 100 °C.' },
        { q: 'How do I adjust recipes at altitude?', a: 'For boiled foods, a common rule of thumb is to add about a minute of cooking time per 300 m of elevation, then test rather than trusting the clock. A pressure cooker is the reliable fix: it holds pressure above atmospheric and brings the boiling point back above 100 °C.' },
        { q: 'Why does water boil cooler at altitude?', a: 'Boiling happens when vapour pressure equals the surrounding air pressure. Higher up there is less air above you, so less pressure to overcome and the water reaches that balance at a lower temperature. In a vacuum water boils at room temperature for the same reason.' },
        { q: 'Does this work for other liquids?', a: 'The pattern does — every liquid boils at a lower temperature as pressure drops — but the numbers here are specific to water. Alcohol, for example, boils at 78 °C at sea level and falls at its own rate.' }
      ],
      related: ['recipe-scaling-calculator', 'temperature-converter'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.65, updatedAt: '2026-11-29' },
  },
  {
    id: 'daily-commute-cost',
    slug: 'daily-commute-cost-calculator',
    name: 'Daily Commute Cost Calculator',
    shortDesc: 'Calculate the true cost of your daily commute.',
    tagline: 'See what your drive costs.',
    category: 'daily',
    iconName: 'Car',
    keywords: ['commute cost', 'driving cost', 'gas cost commute', 'commute calculator'],
    kind: 'config',
    config: {
      fields: [
        { id: 'distanceKm', label: 'One-Way Distance (km)', type: 'number', defaultValue: 30, min: 1 },
        { id: 'fuelEfficiency', label: 'Fuel Efficiency (L/100km)', type: 'number', defaultValue: 8, min: 1, step: 0.5 },
        { id: 'gasPrice', label: 'Gas Price ($/L)', type: 'number', defaultValue: 1.5, min: 0, step: 0.01 },
        { id: 'workDays', label: 'Work Days per Month', type: 'number', defaultValue: 22, min: 1, max: 31 }
      ],
      results: [
        { label: 'Daily Cost', formulaCode: '(distanceKm*2*fuelEfficiency/100)*gasPrice', suffix: '$', accent: true },
        { label: 'Monthly Cost', formulaCode: '(distanceKm*2*fuelEfficiency/100)*gasPrice*workDays', suffix: '$' },
        { label: 'Annual Cost', formulaCode: '(distanceKm*2*fuelEfficiency/100)*gasPrice*workDays*12', suffix: '$' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'This does not include parking, tolls, or vehicle wear.',
        'Remote work 2 days per week saves 40% on commute costs.',
        'Litres per 100 km is a fuel consumption figure, so lower is better.'
      ],
    },
    content: {
      intro: 'The Daily Commute Cost Calculator works out what the drive to and from work costs in fuel each day, month and year. Give it your one-way distance, the fuel consumption and the pump price, and it multiplies the round trip across your working month.',
      howItWorks: 'A round trip is twice the one-way distance. Fuel used is that distance multiplied by litres per 100 km and divided by 100. Multiplying litres by the price per litre gives the daily cost; multiply by working days per month for the monthly figure, then by 12 for the year. Parking, tolls, insurance and servicing are not part of the result.',
      example: 'A 30 km each-way commute in a car using 8 L/100 km at $1.50 a litre: 60 km x 8 / 100 = 4.8 litres a day, costing $7.20. At 22 working days that is $158.40 a month, and $1,900.80 over a year.',
      formulas: [{ label: 'Cost', expression: 'Litres per round trip = 2 x distance x L/100km / 100; cost = litres x price' }],
      resultExplanations: [
        { resultLabel: 'Daily Cost', explanation: 'Fuel cost for a round trip commute.' },
        { resultLabel: 'Monthly Cost', explanation: 'Daily cost multiplied by working days per month.' },
        { resultLabel: 'Annual Cost', explanation: 'Monthly cost multiplied by 12, assuming the same working pattern all year.' }
      ],
      workflowLinks: [
        { slug: 'budget-calculator', step: 'Include commute costs in your monthly budget.' },
        { slug: 'fuel-cost-calculator', step: 'Calculate fuel costs for any trip.' }
      ],
      faqs: [
        { q: 'How accurate is this?', a: 'It estimates fuel cost only. Add parking, tolls, insurance, and maintenance for the full cost of commuting.' },
        { q: 'Does this include wear and tear?', a: 'No. Depreciation, insurance, tyres and servicing all add to the cost of every kilometre, so the real figure is higher than the fuel bill alone.' },
        { q: 'Why is my real cost higher than this?', a: 'Official fuel consumption figures come from test cycles. Cold starts, traffic, air conditioning and roof racks all raise real-world consumption, sometimes well above the sticker number.' },
        { q: 'Is remote work cheaper?', a: 'Yes. Every day you work from home removes one round trip, which is the daily figure above — $7.20 a day in the example, or about $158 a month at 22 working days.' },
        { q: 'How do I find my real fuel consumption?', a: 'Fill the tank, reset the trip meter, drive normally until the next fill, then divide the litres you put in by the distance covered and multiply by 100. That real figure is usually higher than the manufacturer claim, especially on short commutes where the engine never warms up.' }
      ],
      tables: [
        {
          caption: 'Monthly fuel cost by one-way distance and consumption',
          columns: ['One-way distance', '6 L/100km', '8 L/100km', '10 L/100km'],
          rows: [
            ['10 km', '$39.60', '$52.80', '$66.00'],
            ['20 km', '$79.20', '$105.60', '$132.00'],
            ['30 km', '$118.80', '$158.40', '$198.00'],
            ['40 km', '$158.40', '$211.20', '$264.00'],
          ],
          note: 'Monthly cost at 22 working days and $1.50 a litre: 2 x distance x consumption / 100 x price x 22. Divide a cell by 22 for the daily figure and multiply it by 12 for the year. Thirstier cars and longer commutes multiply rather than add, which is why moving 10 km further out can cost more than the rent it saves.',
        },
      ],
      related: ['budget-calculator', 'fuel-cost-calculator', 'gas-mileage-calculator', 'trip-cost-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.75, updatedAt: '2026-11-28', title: 'Daily Commute Cost Calculator - Fuel Cost', description: 'Work out what the drive to work costs in fuel per day, month and year from your one-way distance, consumption and pump price, with a monthly cost table.' },
  },
  {
    id: 'sa-fuel',
    slug: 'south-africa-fuel-calculator',
    name: 'South Africa Fuel Calculator',
    shortDesc: 'Calculate trip fuel costs with official October 2026 SA petrol and diesel prices by province.',
    tagline: 'Know your fuel cost before you hit the N1.',
    category: 'daily',
    iconName: 'Fuel',
    badge: 'SA',
    featured: true,
    keywords: ['fuel calculator south africa', 'petrol price south africa', 'fuel cost calculator', 'south africa fuel', 'petrol price', 'diesel price', 'sa fuel calculator', 'fuel price gauteng', 'road trip fuel cost'],
    kind: 'custom',
    componentId: 'SaFuelCalculator',
    content: {
      intro:
        'The South Africa Fuel Calculator estimates your trip fuel cost using the official DMPR-regulated petrol and diesel prices effective 7 October 2026. Select your province, pick your fuel type, enter the distance and your car consumption, and instantly see how many litres you need and what the trip will cost in Rand. Petrol prices are regulated pump prices; diesel figures are official wholesale baselines, and forecourt diesel prices vary by station.',
      howItWorks:
        'Choose your province to load the correct inland or coastal price. Enter trip distance and fuel consumption in litres per 100 kilometres. Litres needed equal distance multiplied by consumption and divided by 100, then multiplied by the price per litre to produce total cost and cost per kilometre.',
      example:
        'Johannesburg to Durban is 568 km. At 7.5 L/100km on 95 Unleaded (R30.25/L inland, effective 7 October 2026), you need 42.6 litres costing R1,288.65 total, or about R2.27 per kilometre.',
      formulas: [
        { label: 'Litres Needed', expression: 'Litres = Distance x Consumption / 100' },
        { label: 'Total Cost', expression: 'Cost = Litres x Price per Litre' },
      ],
      resultExplanations: [
        { resultLabel: 'Fuel Needed', explanation: 'Total litres your car will consume for the trip distance at the given fuel consumption rate.' },
        { resultLabel: 'Total Cost', explanation: 'The estimated Rand amount you will spend on fuel for the entire trip.' },
        { resultLabel: 'Cost per km', explanation: 'The fuel cost per kilometre, useful for comparing trips or budgeting monthly travel.' },
      ],
      workflowLinks: [
        { slug: 'fuel-cost-calculator', step: 'Compare with global fuel cost estimates.' },
        { slug: 'budget-calculator', step: 'Include fuel costs in your monthly budget.' },
        { slug: 'currency-converter', step: 'Convert fuel costs to other currencies for cross-border trips.' },
      ],
      faqs: [
        { q: 'How often do South African fuel prices change?', a: 'The Department of Mineral and Petroleum Resources (DMPR) adjusts fuel prices on the first Wednesday of every month based on international oil prices, the rand/dollar exchange rate, transport costs, and local levies. The prices in this tool are effective 7 October 2026; the next scheduled adjustment is 4 November 2026 and was not yet published when the data was last verified on 28 October 2026.' },
        { q: 'Why are inland prices higher than coastal?', a: 'Inland prices include the cost of transporting fuel from coastal ports and refineries to inland regions. In the October 2026 schedule the inland petrol price is 87 cents per litre above the coastal price.' },
        { q: 'What is the difference between Diesel 50ppm and 500ppm?', a: 'Diesel 50ppm has lower sulphur content (50 parts per million) and is typically more expensive. It is required for newer engines with advanced emissions systems. The official DMPR diesel figures are wholesale baselines; forecourt diesel prices are deregulated and vary by station.' },
        { q: 'Are these prices official?', a: 'The petrol prices are the regulated retail prices published by the DMPR effective 7 October 2026. The diesel figures are that schedule’s wholesale baselines. Always confirm the price at the pump, which can differ for diesel and can change at any time.' },
      ],
      sources: [
        {
          label: 'Department of Mineral and Petroleum Resources (DMPR)',
          expression: 'Official fuel prices effective 7 October 2026',
          note: 'https://www.dmpr.gov.za/Services/Petroleum-Resources/Fuel-Prices — the primary schedule used for every price in this calculator.',
        },
        {
          label: 'Petrol Price October 2026',
          expression: 'Secondary confirmation of the DMPR October 2026 figures',
          note: 'https://petrolprice.co.za/petrol-price-october-2026/ — used to cross-check the effective date, zone differentials, and product changes.',
        },
      ],
      related: ['fuel-cost-calculator', 'budget-calculator', 'currency-converter'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.9, updatedAt: '2026-10-30' },
  },
  {
    id: 'gas-mileage',
    slug: 'gas-mileage-calculator',
    name: 'Gas Mileage & Fuel Economy Calculator',
    shortDesc: 'Calculate vehicle fuel economy and convert between US MPG, Imperial MPG, and L/100 km.',
    tagline: 'Track gas mileage and convert fuel efficiency across US, UK, and metric standards.',
    category: 'daily',
    iconName: 'Car',
    badge: 'Popular',
    keywords: ['gas mileage calculator', 'mpg calculator', 'fuel economy calculator', 'liters per 100km calculator', 'fuel consumption calculator', 'miles per gallon'],
    kind: 'custom',
    componentId: 'FuelEconomyCalculator',
    content: {
      tables: [
        {
          caption: 'Fuel economy over 500 km',
          columns: ['Fuel used (L)', 'L/100 km', 'US mpg', 'Imperial mpg'],
          rows: [
            ['30', '6.00', '39.2', '47.1'],
            ['40', '8.00', '29.4', '35.3'],
            ['50', '10.00', '23.5', '28.2'],
            ['60', '12.00', '19.6', '23.5'],
          ],
          note: 'Litres per 100 km is litres ÷ kilometres × 100; the two mpg figures convert kilometres to miles and litres to the US (3.785 L) or imperial (4.546 L) gallon. US and imperial mpg differ by about 20% for the same car, which is why the unit has to be stated.',
        },
      ],
      intro: 'The Gas Mileage & Fuel Economy Calculator computes vehicle fuel efficiency from distance traveled and fuel consumed. It displays equivalent ratings across US miles per gallon (MPG), UK Imperial miles per gallon, and metric liters per 100 kilometers (L/100 km).',
      howItWorks: 'Distance and fuel volume are converted to standard units. US MPG is miles divided by US gallons. Imperial MPG is miles divided by UK imperial gallons (1 Imperial gallon ≈ 1.20095 US gallons). L/100 km is calculated as (liters / kilometers) × 100.',
      example: 'Driving 300 miles on 10 US gallons of gasoline yields 30.00 US MPG, 36.03 Imperial MPG, and 7.84 L/100 km.',
      formulas: [
        { label: 'US MPG', expression: 'US MPG = Miles / US Gallons' },
        { label: 'Imperial MPG', expression: 'Imperial MPG = Miles / Imperial Gallons = US MPG × 1.20095' },
        { label: 'Liters per 100 km', expression: 'L/100 km = 235.215 / US MPG = (Liters / Kilometers) × 100' },
      ],
      resultExplanations: [
        { resultLabel: 'US miles per gallon', explanation: 'Standard American fuel efficiency rating indicating distance covered per US liquid gallon.' },
        { resultLabel: 'Imperial miles per gallon', explanation: 'United Kingdom and Commonwealth fuel rating based on the larger Imperial gallon (4.546 liters).' },
        { resultLabel: 'Liters per 100 km', explanation: 'Standard metric fuel consumption figure indicating fuel volume needed to travel 100 kilometers.' },
      ],
      workflowLinks: [
        { slug: 'fuel-cost-calculator', step: 'Estimate trip fuel expense using your vehicle fuel economy.' },
        { slug: 'daily-commute-cost-calculator', step: 'Calculate monthly and annual commuting costs based on gas consumption.' },
      ],
      faqs: [
        { q: 'Why is UK MPG higher than US MPG?', a: 'A UK Imperial gallon is about 20% larger than a US liquid gallon (4.546 liters vs 3.785 liters), so a car travels more miles per Imperial gallon.' },
        { q: 'How do I accurately measure my car MPG?', a: 'Fill your tank completely and reset the trip odometer. Drive normally until your next fill-up, fill to full again, and divide the trip miles by the exact gallons pumped.' },
        { q: 'Why is a lower L/100 km number better?', a: 'L/100 km measures consumption (fuel used per distance), whereas MPG measures efficiency (distance per fuel). Lower consumption means better fuel economy.' },
      ],
      related: ['fuel-cost-calculator', 'daily-commute-cost-calculator', 'speed-converter'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.8, updatedAt: '2026-11-29' },
  },
  {
    id: 'word-counter',
    slug: 'word-counter',
    name: 'Word & Character Counter',
    shortDesc: 'Count words, characters with and without spaces, sentences, paragraphs, and estimated reading time.',
    tagline: 'Detailed text metrics and customizable reading time estimation.',
    category: 'daily',
    iconName: 'Receipt',
    keywords: ['word counter', 'character counter', 'word count tool', 'reading time calculator', 'sentence counter', 'text analyzer'],
    kind: 'custom',
    componentId: 'WordCounterCalculator',
    content: {
      tables: [
        {
          caption: 'Reading time at 238 words per minute',
          columns: ['Words', 'Estimated reading time'],
          rows: [
            ['250', '1.1 min'],
            ['500', '2.1 min'],
            ['1,000', '4.2 min'],
            ['2,000', '8.4 min'],
            ['5,000', '21.0 min'],
            ['10,000', '42.0 min'],
          ],
          note: 'Each value is words divided by the 238 wpm default the tool uses, the average silent reading speed for adults reading English. Change the speed field and the estimate scales linearly; the tool counts whitespace-separated tokens, so hyphenated words count as one.',
        },
      ],
      intro: 'The Word & Character Counter provides real-time text statistics including word count, character count (with and without spaces), sentence count, paragraph count, and an estimated reading time based on an adjustable words-per-minute speed.',
      howItWorks: 'Text is parsed using Unicode whitespace patterns to isolate words. Sentences are counted using terminal punctuation markers (. ! ?), paragraphs are separated by newlines, and reading duration is calculated by dividing total words by the reading speed (defaulting to 238 words per minute).',
      example: 'Pasting a 500-word essay reveals 3,150 characters with spaces, 2,650 characters without spaces, 24 sentences, 5 paragraphs, and an estimated reading time of 2.1 minutes at 238 WPM.',
      formulas: [
        { label: 'Word Count', expression: 'Words = Count of non-empty whitespace-separated tokens' },
        { label: 'Reading Time', expression: 'Reading Minutes = Words / Reading Speed (WPM)' },
      ],
      resultExplanations: [
        { resultLabel: 'Words', explanation: 'Total count of individual words in the entered text.' },
        { resultLabel: 'Characters with spaces', explanation: 'Total byte length and typography count including all spaces, tabs, and line breaks.' },
        { resultLabel: 'Estimated reading time', explanation: 'Projected minutes required for an average adult to read the passage at the selected reading speed.' },
      ],
      workflowLinks: [
        { slug: 'time-card-calculator', step: 'Log client writing, editing, or transcription project hours.' },
        { slug: 'percentage-calculator', step: 'Calculate target keyword densities or length ratios.' },
      ],
      faqs: [
        { q: 'What is the average adult reading speed?', a: 'Standard research indicates most adults read non-technical prose at approximately 200 to 250 words per minute (commonly standardized at 238 WPM).' },
        { q: 'Are hyphenated words counted as one word or two?', a: 'Standard tokenization treats hyphenated compound words without internal spaces as a single lexical word unit.' },
        { q: 'Does this tool store or upload my text?', a: 'No. All counting, text analysis, and reading time estimation happen 100% locally in your browser session.' },
      ],
      related: ['screen-time-cost-calculator', 'scientific-calculator', 'percentage-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.8, updatedAt: '2026-11-29' },
  },
  {
    id: 'dimensional-weight',
    slug: 'dimensional-weight-calculator',
    name: 'Dimensional Weight Calculator',
    shortDesc: 'Calculate billable parcel weight from carton dimensions, carrier divisor, and actual weight.',
    tagline: 'A light box can still be a heavy shipment.',
    category: 'daily',
    iconName: 'Truck',
    badge: 'Shipping',
    featured: false,
    keywords: [
      'dimensional weight calculator',
      'dim weight calculator',
      'how to calculate dimensional weight',
      'billable weight calculator',
      'ups dimensional weight',
      'fedex dimensional weight',
    ],
    kind: 'custom',
    componentId: 'DimensionalWeightCalculator',
    content: {
      intro:
        'The Dimensional Weight Calculator works out what a parcel is billed at when its size, rather than its scale weight, decides the price. Enter the carton dimensions, the actual weight, and the carrier divisor, and it returns the dimensional weight, the billable weight, and how far the parcel is above its actual weight.',
      howItWorks:
        'Carton volume is length x width x height in the carrier unit. Dividing volume by the carrier divisor gives dimensional weight in pounds or kilograms. The billable weight is the greater of that figure and the actual weight. A parcel whose dimensional weight exceeds its actual weight is described as being billed by dimension, and the difference is the weight it is effectively paying for but does not weigh.',
      example:
        'A carton measuring 20 x 16 x 12 inches has a volume of 3,840 cubic inches. Under the UPS and FedEx daily-rate divisor of 139, its dimensional weight is 3,840 / 139 = 27.6 lb. A 10 lb parcel is therefore billed at 27.6 lb, about 176% above its actual weight. The same carton under the 166 retail divisor is 23.1 lb.',
      formulas: [
        { label: 'Carton volume', expression: 'length x width x height' },
        { label: 'Dimensional weight', expression: 'volume / carrier divisor' },
        { label: 'Billable weight', expression: 'max(actual weight, dimensional weight)' },
        {
          label: 'Over actual weight',
          expression: '(billable weight - actual weight) / actual weight x 100',
          note: 'Shown only when actual weight is above zero.',
        },
      ],
      sources: [
        {
          label: 'UPS - Dimensional Weight',
          expression: 'Daily-rate and retail divisors for parcel billing',
          note: 'UPS publishes 139 for daily rates and 166 for retail rates in the US. Service and country can change the rule.',
        },
        {
          label: 'FedEx - Dimensional Weight',
          expression: 'How FedEx calculates dimensional weight',
          note: 'FedEx uses a 139 divisor for US domestic parcel services. Confirm the current tariff before quoting a shipment.',
        },
        {
          label: 'USPS - Dimensional Weight',
          expression: 'When USPS applies dimensional weight',
          note: 'USPS uses a 166 divisor and applies dimensional weight to specified services and sizes. Not every parcel is affected.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Billable weight',
          explanation:
            'The weight the carrier prices. It is the greater of the dimensional and actual figures, before any rounding up to the next whole pound or kilogram.',
        },
        {
          resultLabel: 'Dimensional weight',
          explanation:
            'The hypothetical weight of the space the carton occupies. It is a billing convention, not a physical property of the parcel.',
        },
        {
          resultLabel: 'Over actual weight',
          explanation:
            'How much larger the billable weight is than the scale weight. A high percentage means the packaging, not the product, is driving the shipping cost.',
        },
      ],
      workflowLinks: [
        { slug: 'price-per-unit-calculator', step: 'Compare the shipping cost per item across pack sizes.' },
        { slug: 'trip-cost-calculator', step: 'Price a delivery run or a market trip that includes tolls and parking.' },
        { slug: 'room-volume-calculator', step: 'Measure a larger space when the shipment is furniture or equipment.' },
      ],
      faqs: [
        {
          q: 'Why is my parcel billed at a higher weight than I measured?',
          a: 'The carrier is charging for the space the carton occupies, not just its mass. A large box filled mostly with air still takes up room in a van or aircraft. Reducing the carton size is often the fastest way to lower the bill.',
        },
        {
          q: 'Which divisor should I use?',
          a: 'Match the carrier and service on your label. In the US, UPS and FedEx daily rates use 139, retail rates and USPS use 166, and metric air tariffs commonly use 5,000 or 6,000. The divisor is a commercial term, so confirm it in the current tariff rather than assuming it never changes.',
        },
        {
          q: 'Does dimensional weight apply to every parcel?',
          a: 'No. Carriers apply it to specific services and above certain sizes, and some small or flat-rate services are exempt. The calculator always shows the comparison, so you can see whether dimension actually governs for the entered profile.',
        },
        {
          q: 'How do carriers round the result?',
          a: 'Most round up to the next whole pound or kilogram, and some apply a minimum billable weight. This calculator shows the exact figure so you can see how close the parcel is to the next step, then check the carrier rule for the service you are using.',
        },
        {
          q: 'How can I reduce dimensional weight?',
          a: 'Use the smallest carton that protects the product, remove void fill where a shorter box will do, and consider a poly mailer for soft goods. Do not trade protection for size: a damaged parcel costs more than the weight difference.',
        },
      ],
      related: ['price-per-unit-calculator', 'trip-cost-calculator', 'room-volume-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.86, updatedAt: '2026-10-26' },
  }
];
