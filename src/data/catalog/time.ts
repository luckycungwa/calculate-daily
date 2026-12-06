import { CalculatorMeta } from '../../types';

export const TIME_CALCULATORS: CalculatorMeta[] = [
  {
    id: 'work-hours',
    slug: 'work-hours-calculator',
    name: 'Work Hours Calculator',
    shortDesc: 'Calculate total hours worked between start and end times minus breaks.',
    tagline: 'Know your exact shift length and hours.',
    category: 'time',
    iconName: 'Clock',
    badge: 'Workplace',
    keywords: ['work hours', 'hours calculator', 'time clock', 'shift hours', 'hours worked', 'break time', 'payroll hours'],
    kind: 'config',
    config: {
      fields: [
        { id: 'startHour', label: 'Start Hour (0-23)', type: 'number', defaultValue: 9, min: 0, max: 23 },
        { id: 'startMin', label: 'Start Minutes', type: 'number', defaultValue: 0, min: 0, max: 59 },
        { id: 'endHour', label: 'End Hour (0-23)', type: 'number', defaultValue: 17, min: 0, max: 23 },
        { id: 'endMin', label: 'End Minutes', type: 'number', defaultValue: 30, min: 0, max: 59 },
        { id: 'breakMin', label: 'Break Duration', type: 'number', defaultValue: 30, min: 0, suffix: 'min' },
      ],
      results: [
        { label: 'Hours Worked', formulaCode: '(function(){ var s = startHour * 60 + startMin; var e = endHour * 60 + endMin; if (e < s) { e += 1440; } return Math.max(0, e - s - breakMin) / 60; })()', suffix: 'hours', accent: true },
        { label: 'Minutes Worked', formulaCode: '(function(){ var s = startHour * 60 + startMin; var e = endHour * 60 + endMin; if (e < s) { e += 1440; } return Math.max(0, e - s - breakMin); })()', suffix: 'min' },
        { label: 'Overtime (over 8h)', formulaCode: '(function(){ var s = startHour * 60 + startMin; var e = endHour * 60 + endMin; if (e < s) { e += 1440; } return Math.max(0, (Math.max(0, e - s - breakMin) / 60) - 8); })()', suffix: 'hours' },
      ],
      formulaDescription: 'Hours = (End time - Start time - Break) in minutes / 60, with an end time earlier than the start treated as the next day',
      tips: [
        'Shifts that cross midnight are handled: 22:00 to 06:00 counts as 8 hours.',
        'Use the 24-hour clock so afternoon shifts are unambiguous.',
        'Subtract every unpaid break to match payroll.',
        'Overtime is reported against an 8-hour day, so adjust for your own contract and local rules.'
      ],
    },
    content: {
      intro:
        'The Work Hours Calculator converts a start time, an end time and an unpaid break into the exact hours worked, in both decimal hours and minutes. It also reports anything beyond eight hours as overtime. Decimal hours matter because payroll systems bill in tenths and hundredths, not in hours and minutes, and that conversion is where timesheets usually go wrong.',
      howItWorks:
        'Both times are converted to minutes since midnight, the break is subtracted, and the remainder is divided by 60. That division is what produces a decimal — 8 hours 30 minutes becomes 8.5, not 8.30, because 30 minutes is half an hour rather than thirty hundredths. If the end time is earlier than the start time, 1,440 minutes are added to the end, which treats the shift as finishing the next day and is what makes overnight shifts work. The result is floored at zero, so a break longer than the shift produces no negative hours.',
      example:
        'A 9:00 to 17:30 shift with a 30-minute unpaid lunch gives 1,050 − 540 − 30 = 480 minutes, which is exactly 8.0 hours and 0.0 overtime. The same shift crossing midnight — 22:00 to 06:00 with a 30-minute break — is 480 − 30 = 450 minutes, or 7.5 hours, because the end time is treated as the following day. A 9:00 to 18:00 shift with a 45-minute break is 495 minutes, or 8.25 hours, with 0.25 hours of overtime.',
      formulas: [
        {
          label: 'Hours Worked',
          expression: 'Hours = (End - Start - Break) minutes / 60',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Hours Worked',
          explanation:
            'The total paid time in decimal hours between start and end, after subtracting unpaid breaks.',
        },
        {
          resultLabel: 'Minutes Worked',
          explanation:
            'The same total expressed in minutes, useful for payroll systems that track exact minutes.',
        },
        {
          resultLabel: 'Overtime (over 8h)',
          explanation:
            'Hours beyond a standard eight-hour day. Adjust for your contract, since overtime rules and thresholds vary by country and employer.',
        },
      ],
      workflowLinks: [
        { slug: 'decimal-hours-calculator', step: 'Convert the result into the decimal form payroll uses.' },
        { slug: 'hourly-to-annual-salary-calculator', step: 'Turn hours worked into income projections.' },
        { slug: 'weekly-hours-calculator', step: 'Total a whole week of shifts.' },
      ],
      faqs: [
        { q: 'How do I calculate hours worked by hand?', a: 'Convert both times to minutes since midnight, subtract the break, then divide by 60. A 9:00 to 17:30 shift with a 30-minute lunch is 480 minutes, so 8 hours. If the end time is earlier than the start, add 24 hours to it first.' },
        { q: 'Does it handle overnight shifts?', a: 'Yes. If the end time is earlier than the start time, the calculator treats the shift as ending the next day. A 22:00 to 06:00 shift therefore counts as eight elapsed hours rather than a negative number.' },
        { q: 'Should breaks be included?', a: 'Only unpaid breaks should be subtracted. Paid rest breaks stay within working hours, while a lunch break is usually unpaid and comes off the total. If your contract is unclear on which is which, payroll is the authority, not a calculator.' },
        { q: 'Why do payroll systems want decimal hours?', a: 'Because they multiply hours by a rate. 8 hours 30 minutes cannot be multiplied directly, but 8.5 can. Converting 30 minutes to 0.5 hours is the step, and treating it as 0.30 overpays or underpays depending on direction — always check which the timesheet expects.' },
        { q: 'How is overtime counted?', a: 'This tool reports anything over 8 hours in the shift, which is a common daily threshold. Many jurisdictions use a weekly threshold of 40 hours instead, or a mix, so use the figure as a reference and apply your own rules.' },
      ],
      related: ['minutes-to-hours-calculator', 'decimal-hours-calculator', 'days-to-weeks-calculator', 'hourly-to-annual-salary-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.7,
      updatedAt: '2026-12-03',
      title: 'Work Hours Calculator - Shift Hours & Breaks',
      description: 'Turn a start time, an end time and an unpaid break into the hours you actually worked, in decimal hours and in minutes, overnight shifts included.',
    },
  },
  {
    id: 'decimal-hours',
    slug: 'decimal-hours-calculator',
    name: 'Decimal Hours Converter',
    shortDesc: 'Convert hours and minutes into decimal hours instantly.',
    tagline: 'Time in payroll decimal form, ready to bill.',
    category: 'time',
    iconName: 'Timer',
    keywords: ['decimal hours', 'hours and minutes', 'convert minutes to decimal', 'time to decimal', 'payroll time'],
    kind: 'config',
    config: {
      fields: [
        { id: 'hours', label: 'Hours', type: 'number', defaultValue: 7, min: 0, suffix: 'hr' },
        { id: 'minutes', label: 'Minutes', type: 'number', defaultValue: 45, min: 0, max: 59, suffix: 'min' },
      ],
      results: [
        { label: 'Decimal Hours', formulaCode: 'hours + minutes / 60', suffix: 'hrs', accent: true },
        { label: 'Total Minutes', formulaCode: 'hours * 60 + minutes', suffix: 'min' },
      ],
      formulaDescription: 'Decimal hours = Hours + Minutes / 60',
      tips: [
        'Payroll often bills in quarter-hour (0.25) or tenth-hour (0.1) increments.',
        '30 minutes is 0.5 hours; 45 minutes is 0.75 hours.',
        'Multiply decimal hours by an hourly rate to get pay: 7.75 x $20 = $155.00.',
      ],
    },
    content: {
      tables: [
        {
          caption: 'Clock time as decimal hours',
          columns: ['Time', 'Decimal hours', 'Total minutes'],
          rows: [
            ['7:00', '7.00', '420'],
            ['7:15', '7.25', '435'],
            ['7:30', '7.50', '450'],
            ['7:45', '7.75', '465'],
            ['8:00', '8.00', '480'],
          ],
          note: 'Decimal hours are the hours plus minutes ÷ 60, so each 15 minutes adds 0.25. Payroll systems that bill in quarter hours accept 7.75 directly; multiplying by an hourly rate gives gross pay for the shift.',
        },
      ],
      intro:
        'The Decimal Hours Converter turns a duration written as hours and minutes into the decimal form used on timesheets, invoices and payroll systems. Seven hours and 45 minutes becomes 7.75, which is the number a rate can actually be multiplied by.',
      howItWorks:
        'Only the minutes need converting. Dividing them by 60 gives their fraction of an hour — 15 minutes is 0.25, 30 is 0.5, 45 is 0.75 — and that fraction is added to the whole hours. The second result multiplies the same duration back out into total minutes, which is the easiest way to check a conversion against a clock or an app.',
      example:
        'Seven hours and 45 minutes is 7 + 45/60 = 7.75 decimal hours, or 465 total minutes. Twenty minutes gives 7.3333, often written 7.33, and five minutes gives 7.0833. At $20 an hour, 7.75 hours bills as $155.00.',
      formulas: [
        {
          label: 'Decimal Hours',
          expression: 'Decimal = Hours + Minutes / 60',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Decimal Hours',
          explanation:
            'The time in the base-10 form used by payroll and invoicing, where 7:45 becomes 7.75.',
        },
        {
          resultLabel: 'Total Minutes',
          explanation:
            'The complete duration in minutes, a quick cross-check for billing accuracy.',
        },
      ],
      workflowLinks: [
        { slug: 'work-hours-calculator', step: 'Compute total shift hours before converting to decimal.' },
        { slug: 'hourly-to-annual-salary-calculator', step: 'Multiply decimal hours by your rate for pay.' },
      ],
      faqs: [
        { q: 'How do I convert minutes to decimal hours?', a: 'Divide the minutes by 60. Fifteen minutes is 0.25 hours, 30 minutes is 0.5, and 45 minutes is 0.75. Anything that does not divide evenly leaves a repeating decimal — 20 minutes is 0.3333, which is usually rounded to 0.33 on a timesheet.' },
        { q: 'Why does payroll use decimal time?', a: 'Because pay is a rate multiplied by hours, and 7.75 x $20 can be done directly. Clock time is base-60, so 7 hours 45 minutes has to be converted before it can be multiplied by anything.' },
        { q: 'How many decimal hours is 8 hours 20 minutes?', a: '20 / 60 = 0.3333, so it is 8.3333 decimal hours — 8.33 if rounded to two places. Truncating to 8.3 instead loses about two minutes of pay per shift.' },
        { q: 'Should I round the decimal hours?', a: 'Follow whatever your employer or client specifies. Many payroll systems round to the nearest quarter hour, some to a tenth. Round the final figure, not the minutes, and state the rule on the invoice so the total is reproducible.' },
        { q: 'Does this handle time over 24 hours?', a: 'Yes, the hours field has no upper limit, so a 30-hour week entered as 30 hours 0 minutes converts normally. For a full week of shifts, add the daily decimal hours together first, then bill the total.' },
      ],
      related: ['minutes-to-hours-calculator', 'work-hours-calculator', 'days-to-weeks-calculator', 'hourly-to-annual-salary-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.65,
      updatedAt: '2026-12-03',
    },
  },
  {
    id: 'days-weeks',
    slug: 'days-to-weeks-calculator',
    name: 'Days to Weeks & Months',
    shortDesc: 'Convert a day count into weeks and months instantly.',
    tagline: 'Timelines in the units you actually plan with.',
    category: 'time',
    iconName: 'CalendarDays',
    keywords: ['days to weeks', 'days to months', 'days calculator', 'weeks to days', 'time period', 'timeline'],
    kind: 'config',
    config: {
      fields: [
        { id: 'days', label: 'Number of Days', type: 'number', defaultValue: 90, min: 1 },
      ],
      results: [
        { label: 'Weeks', formulaCode: 'days / 7', suffix: 'weeks' },
        { label: 'Months (avg)', formulaCode: 'days / 30.44', suffix: 'months', accent: true },
        { label: 'Years', formulaCode: 'days / 365', suffix: 'years' },
      ],
      formulaDescription: 'Weeks = Days / 7; Months = Days / 30.44',
      tips: [
        'A month averages 30.44 days across the calendar year.',
        'For exact calendar math, count the specific start and end dates.',
      ],
    },
    content: {
      tables: [
        {
          caption: 'Days converted to weeks, average months and years',
          columns: ['Days', 'Weeks', 'Months (avg)', 'Years'],
          rows: [
            ['7', '1.00', '0.23', '0.019'],
            ['14', '2.00', '0.46', '0.038'],
            ['30', '4.29', '0.99', '0.082'],
            ['90', '12.86', '2.96', '0.247'],
            ['180', '25.71', '5.91', '0.493'],
            ['365', '52.14', '11.99', '1.000'],
          ],
          note: 'Weeks divide by 7 and years by 365, both exact. Months divide by 30.44, the average length of a calendar month over the 400-year Gregorian cycle, which is why 365 days comes out just under 12 months rather than exactly 12.',
        },
      ],
      intro:
        'The Days to Weeks & Months converter restates a day count in weeks, average months and years. A number of days is precise but hard to picture; the same span in weeks or months is what makes a deadline, a savings challenge or a training block feel like a real length of time.',
      howItWorks:
        'Weeks are days divided by seven, so 90 days becomes 12.86 weeks — 12 full weeks and six leftover days. Months use an average of 30.44 days, derived from 365.25 days across twelve months, because calendar months are all different lengths. Years use 365 days. The averages make a multi-month span readable, but they are approximations: a specific 90-day window may cover three full calendar months and a bit, or two months and change, depending on which months it lands in.',
      example:
        '90 days is 12.86 weeks, which is 12 weeks and 6 days, or about 2.96 average months — roughly two months and 29 days. In years that is 0.25, a quarter of a year. A 30-day span is 4.29 weeks, and 365 days is exactly 52.14 weeks, which is why a year is described as 52 weeks and a day.',
      formulas: [
        {
          label: 'Weeks',
          expression: 'Weeks = Days / 7',
        },
        {
          label: 'Months',
          expression: 'Months = Days / 30.44',
          note: 'Average month length across the calendar year.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Weeks',
          explanation:
            'The day count broken into 7-day weeks, including the fractional part.',
        },
        {
          resultLabel: 'Months (avg)',
          explanation:
            'The day count in average calendar months, using 30.44 days per month for planning.',
        },
        {
          resultLabel: 'Years',
          explanation:
            'The day count as a fraction of a 365-day year.',
        },
      ],
      workflowLinks: [
        { slug: 'weeks-to-days-calculator', step: 'Convert the other way, from weeks back to days.' },
        { slug: 'months-to-days-calculator', step: 'Check the same span using the average month.' },
        { slug: 'work-hours-calculator', step: 'Plan a schedule in exact working hours.' },
      ],
      faqs: [
        { q: 'How many weeks are in 30 days?', a: '30 / 7 = 4.29 weeks, or 4 weeks and 2 days. Calendar months range from about 4 weeks to 4.4 weeks, which is why the month figure and the week figure rarely line up neatly.' },
        { q: 'How many weeks are in 90 days?', a: '12.86 weeks, which is 12 weeks and 6 days. Ninety days is often quoted as "three months", and by the 30.44-day average it is 2.96 months — close enough for planning, a few days short of three calendar months in most windows.' },
        { q: 'Why does a year show as 52.14 weeks?', a: 'Because 365 / 7 = 52.14. A common year is 52 weeks plus one day, and a leap year is 52 weeks plus two, which is why a fixed date drifts to a different weekday each year.' },
        { q: 'Should I use this or an exact date calculator?', a: 'Use this for planning horizons and rough conversions. For a lease, notice period or age, use exact calendar dates, because 90 days and three months are not the same thing and the gap can matter legally.' },
        { q: 'Does the month figure account for leap years?', a: 'The 30.44 average partly does, since it derives from a 365.25-day year, but the years result uses a flat 365. Over a single year that is a one-day difference, which is invisible in the fractional output but worth knowing if you are converting long spans.' },
      ],
      related: ['weeks-to-days-calculator', 'months-to-days-calculator', 'days-until-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.6,
      updatedAt: '2026-11-29',
    },
  },
  {
    id: 'age',
    slug: 'age-calculator',
    name: 'Age Calculator',
    shortDesc: 'Calculate your exact age in years, months, and days with zodiac sign and next birthday countdown.',
    tagline: 'Your precise age down to the day.',
    category: 'time',
    iconName: 'CalendarDays',
    badge: 'Date & Time',
    keywords: ['age calculator', 'how old am I', 'birthday calculator', 'age in years months days', 'next birthday'],
    kind: 'custom',
    componentId: 'AgeCalculator',
    content: {
      tables: [
        {
          caption: 'Age on 29 November 2026',
          columns: ['Date of birth', 'Age', 'Total days', 'Years'],
          rows: [
            ['1990-06-15', '36 y 5 m 14 d', '13,316', '36'],
            ['2000-06-15', '26 y 5 m 14 d', '9,663', '26'],
            ['2010-06-15', '16 y 5 m 14 d', '6,011', '16'],
            ['1985-12-01', '40 y 11 m 28 d', '14,973', '40'],
            ['2026-01-15', '0 y 10 m 14 d', '318', '0'],
          ],
          note: 'The calculator subtracts the birth date from today field by field, borrowing a month when the day is negative and a year when the month is, so the result matches the calendar rather than an average month length. Total days counts actual calendar days, which is why leap years make it diverge from years × 365.',
        },
      ],
      intro: 'The Age Calculator turns a date of birth into an exact age in years, months and days, alongside total days lived, the zodiac sign and a countdown to the next birthday. Calendar age and elapsed days are different numbers, and both are reported here so you can use whichever the question needs.',
      howItWorks: 'The calculator subtracts the birth date from today in calendar units rather than dividing elapsed seconds. Years are counted first, then months, then days; when the day of the month has not yet been reached this month, it borrows the length of the previous month and steps the month count back. That borrowing is why the day figure can look larger than the day of the month you are in. Total days lived is a separate straight count of elapsed days, and the next birthday is projected forward to the coming year, with the weekday it falls on.',
      example: 'Born 15 June 2000, and viewed on 20 September 2026, the age is 26 years, 3 months and 5 days — the birthday has passed, so three full months have elapsed since it, plus five days. Total days lived across that span is 9,593. The zodiac sign is Gemini, because the birth date falls before the 21 June cutoff, and the next birthday is reported with the weekday it lands on.',
      formulas: [{ label: 'Age', expression: 'Years = today.year − birth.year; adjust if month/day have not passed yet' }],
      resultExplanations: [
        { resultLabel: 'Age (Years, Months, Days)', explanation: 'Your exact age broken into calendar units, counting whole months since your last birthday.' },
        { resultLabel: 'Next Birthday', explanation: 'The weekday and year of your next birthday, plus the number of days until it arrives.' },
      ],
      workflowLinks: [
        { slug: 'date-difference-calculator', step: 'Calculate the exact gap between any two dates.' },
        { slug: 'days-until-calculator', step: 'Count down to any future event.' },
      ],
      faqs: [
        { q: 'How is age calculated in months?', a: 'Months are whole calendar months since your last birthday, not a division of days by 30. That is why 26 years 3 months means three complete months have passed since the birthday, whatever their length.' },
        { q: 'What is my zodiac sign?', a: 'The calculator assigns the standard Western sun sign from the birth month and day, using the usual date ranges. It is the popular-astrology convention, not an astronomical position — the sun actually drifts about one sign from the traditional dates over the past two millennia.' },
        { q: 'Does it handle leap year birthdays?', a: 'A 29 February birthday rolls to 1 March in common years, because the date does not exist. Some jurisdictions legally mark it on 28 February instead, so an official age on that one day can differ by a day.' },
        { q: 'Why is total days lived not years times 365?', a: 'Because leap days accumulate. Every four years adds one, minus the century exceptions, so a 26-year span contains six or seven extra days. The total-days figure counts them exactly; multiplying by 365 would be short by about a week.' },
        { q: 'Does the countdown use my local date?', a: 'It compares dates at midnight UTC, so the answer reflects the calendar date rather than the exact hour. Near midnight in time zones far from UTC the result can change a few hours before or after your local day rolls over.' },
      ],
      related: ['date-difference-calculator', 'days-until-calculator', 'days-to-weeks-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.85, updatedAt: '2026-11-29' },
  },
  {
    id: 'date-difference',
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    shortDesc: 'Find the exact number of days, weeks, months, and business days between any two dates.',
    tagline: 'Precise calendar and business day counts.',
    category: 'time',
    iconName: 'ArrowRightLeft',
    badge: 'Date & Time',
    keywords: ['date difference', 'days between dates', 'business days calculator', 'how many days between', 'date calculator'],
    kind: 'custom',
    componentId: 'DateDifferenceCalculator',
    content: {
      tables: [
        {
          caption: 'Calendar days and business days between dates',
          columns: ['Range', 'Days', 'Weeks and days', 'Business days'],
          rows: [
            ['2026-01-01 → 2026-01-31', '30', '4 w 2 d', '22'],
            ['2026-01-01 → 2026-04-01', '90', '12 w 6 d', '65'],
            ['2026-01-01 → 2026-12-31', '364', '52 w 0 d', '261'],
            ['2026-11-29 → 2026-12-25', '26', '3 w 5 d', '20'],
          ],
          note: 'Days are whole calendar days between the two dates, and business days count Monday to Friday inclusive of both endpoints. Public holidays are not excluded, so a range spanning Christmas still counts the weekdays inside it.',
        },
      ],
      intro: 'The Date Difference Calculator counts the gap between two dates four different ways: total calendar days, weeks and days, years months and days, and business days. The same span produces four different-looking numbers, and which one is correct depends entirely on what you are counting — elapsed time, working capacity, or a contractual period.',
      howItWorks: 'Both dates are read at midnight UTC and subtracted, giving whole elapsed days between them. Weeks are that total divided by seven with the remainder kept as days. The years-months-days figure is counted in calendar units the way a person would: full years first, then months, then leftover days, borrowing from the previous month where needed. Business days iterate every date from the earlier to the later endpoint and count Monday to Friday, including both endpoints — so a Monday-to-Friday week counts five, not four. Public holidays are not excluded anywhere in the calculation.',
      example: 'From 1 January 2026 to 15 March 2026 there are 73 elapsed calendar days, which is 10 weeks and 3 days, or 2 months and 14 days in calendar units. Because both endpoints are counted, the business-day figure is 52 — the span touches 11 working weeks, but the partial weeks at each end add up to fewer than five each. If the end date is moved earlier than the start, the difference is reported in reverse.',
      formulas: [{ label: 'Total Days', expression: 'Total Days = (End Date − Start Date) / 86,400,000' }],
      resultExplanations: [
        { resultLabel: 'Total Days', explanation: 'The raw count of elapsed days between the two dates, not counting the start date itself.' },
        { resultLabel: 'Business Days', explanation: 'Weekdays only, Monday to Friday, counting both endpoints and ignoring public holidays.' },
      ],
      workflowLinks: [
        { slug: 'age-calculator', step: 'Calculate your exact age from a date of birth.' },
        { slug: 'days-until-calculator', step: 'Count down to a specific future date.' },
        { slug: 'work-hours-calculator', step: 'Turn the working days into payable hours.' },
      ],
      faqs: [
        { q: 'Are weekends included in the count?', a: 'Total days includes every calendar day. Business days exclude Saturdays and Sundays entirely, which is why the two figures can differ by nearly 30% over a month.' },
        { q: 'Does it count holidays?', a: 'No. Business days are Monday to Friday only, so a bank holiday counts as a working day here. For contractual deadlines, subtract the public holidays in the relevant country yourself.' },
        { q: 'Can I calculate backward?', a: 'Yes. If the start date is after the end date, the difference is shown as a past span rather than a future one, and the day, week and month counts stay positive.' },
        { q: 'Why do the month count and the day count not match?', a: 'They answer different questions. Dividing 73 days by 30.44 gives about 2.4 months, while the calendar method says 2 months and 14 days, because January and February are 31 and 28 days long. The calendar version matches how leases, notice periods and ages are actually counted.' },
        { q: 'Is the end date included?', a: 'For total days, no — 1 January to 2 January is one day. For business days, yes, both endpoints are counted. That inconsistency is deliberate: it matches how elapsed time and working-day counts are normally used.' },
      ],
      related: ['age-calculator', 'days-until-calculator', 'days-to-weeks-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.8, updatedAt: '2026-11-29', title: 'Date Difference Calculator - Days Between Dates', description: 'Count the days between two dates four ways: total days, weeks and days, years months and days, and the working days between them.' },
  },
  {
    id: 'days-until',
    slug: 'days-until-calculator',
    name: 'Days Until Calculator',
    shortDesc: 'Count down to any future event. See how many days, weeks, and months remain until your target date.',
    tagline: 'Your countdown in calendar units.',
    category: 'time',
    iconName: 'Timer',
    badge: 'Date & Time',
    keywords: ['days until', 'countdown calculator', 'days until christmas', 'days until birthday', 'how many days left'],
    kind: 'custom',
    componentId: 'DaysUntilCalculator',
    content: {
      tables: [
        {
          caption: 'Days from 1 January 2026 to common dates',
          columns: ['Target date', 'Days', 'Weeks and days', 'Day of week'],
          rows: [
            ['2026-02-01', '31', '4 w 3 d', 'Sunday'],
            ['2026-03-01', '59', '8 w 3 d', 'Sunday'],
            ['2026-06-01', '151', '21 w 4 d', 'Monday'],
            ['2026-12-25', '358', '51 w 1 d', 'Friday'],
            ['2027-01-01', '365', '52 w 1 d', 'Friday'],
          ],
          note: 'The tool counts whole calendar days in UTC between today and the target, then splits the total into weeks and a remainder. Because it compares dates rather than times of day, the result does not change with the hour you open the page.',
        },
      ],
      intro: 'The Days Until Calculator counts the calendar days from today to any target date, then restates the same span in whole weeks and leftover days and names the weekday the target falls on. It works in both directions: a future date gives a countdown, a past date gives how long ago it was, and today itself is recognised separately.',
      howItWorks: 'Both dates are reduced to midnight UTC and subtracted, so the answer is a count of calendar dates rather than a duration in hours. The absolute difference is taken, which is what allows past dates to report a clean number of days ago, and the sign decides whether the result is presented as remaining or elapsed. Weeks are the day count divided by seven, floored, with the remainder shown as days — so 18 weeks and 0 days is a span of exactly 126 days, not one that ends mid-week.',
      example: 'From 21 August 2026 to 25 December 2026 there are 126 days, which is exactly 18 weeks and 0 days. The target falls on a Friday. Going the other way, a target of 21 August 2026 viewed on 25 December 2026 reports 126 days ago rather than a negative countdown. A date of today returns the celebration case with zero days rather than a direction.',
      formulas: [{ label: 'Days Until', expression: 'Days = floor((Target Date − Today) / 86,400,000)' }],
      resultExplanations: [
        { resultLabel: 'Days Remaining', explanation: 'Calendar days from today until the target date, or since it if the date has passed.' },
        { resultLabel: 'Weeks', explanation: 'The same span in whole weeks, with leftover days shown separately.' },
        { resultLabel: 'Day of Week', explanation: 'The weekday the target date falls on, useful for scheduling the event itself.' },
      ],
      workflowLinks: [
        { slug: 'age-calculator', step: 'See your complete age breakdown from date of birth.' },
        { slug: 'date-difference-calculator', step: 'Compare any two dates in detail.' },
        { slug: 'add-days-to-date', step: 'Work out the date a fixed number of days away.' },
      ],
      faqs: [
        { q: 'What happens if the date is in the past?', a: 'The calculator takes the absolute difference and reports how many days ago the date was, along with the same weeks-and-days breakdown. It does not show a negative countdown.' },
        { q: 'Is today counted?', a: 'No. If the target is today, the result is zero days with a celebration message. If the target is tomorrow, the result is one day, because the count is of intervening dates rather than inclusive of both ends.' },
        { q: 'Does it account for time zones?', a: 'It compares dates at midnight UTC, so the answer follows the calendar date rather than your local clock. If you are several hours from UTC, the count can tick over before or after your own midnight.' },
        { q: 'Does it skip weekends?', a: 'No, this counts every calendar day. For working days between two dates, use the date difference calculator, which counts Monday to Friday separately.' },
        { q: 'Does it handle leap years?', a: 'Yes, because it subtracts actual dates rather than multiplying an average. A span crossing 29 February is one day longer than the same dates in a common year, and the count reflects that automatically.' },
      ],
      related: ['age-calculator', 'date-difference-calculator', 'days-to-weeks-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.75, updatedAt: '2026-11-29' },
  },
  {
    id: 'time-adder',
    slug: 'time-adder',
    name: 'Time Adder',
    shortDesc: 'Add hours and minutes together.',
    tagline: 'Sum up your time blocks.',
    category: 'time',
    iconName: 'Clock',
    keywords: ['time adder', 'add time', 'add hours and minutes', 'time sum'],
    kind: 'config',
    config: {
      fields: [
        { id: 'hours1', label: 'Hours 1', type: 'number', defaultValue: 2, min: 0 },
        { id: 'minutes1', label: 'Minutes 1', type: 'number', defaultValue: 45, min: 0, max: 59 },
        { id: 'hours2', label: 'Hours 2', type: 'number', defaultValue: 1, min: 0 },
        { id: 'minutes2', label: 'Minutes 2', type: 'number', defaultValue: 30, min: 0, max: 59 },
        { id: 'hours3', label: 'Hours 3', type: 'number', defaultValue: 0, min: 0 },
        { id: 'minutes3', label: 'Minutes 3', type: 'number', defaultValue: 0, min: 0, max: 59 }
      ],
      results: [
        { label: 'Total Hours', formulaCode: 'Math.floor(((hours1*60+minutes1)+(hours2*60+minutes2)+(hours3*60+minutes3))/60)', suffix: 'hrs', accent: true },
        { label: 'Remaining Minutes', formulaCode: '((hours1*60+minutes1)+(hours2*60+minutes2)+(hours3*60+minutes3))%60', suffix: 'min' },
        { label: 'Total Minutes', formulaCode: '(hours1*60+minutes1)+(hours2*60+minutes2)+(hours3*60+minutes3)', suffix: 'min' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'Enter each time block separately.',
        'The calculator carries 60 minutes into 1 hour automatically.',
        'Leave a block at zero to add only two times.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Adding two time blocks',
          columns: ['First block', 'Second block', 'Total', 'Total minutes'],
          rows: [
            ['2:45', '1:30', '4 h 15 min', '255'],
            ['1:20', '2:50', '4 h 10 min', '250'],
            ['0:45', '0:30', '1 h 15 min', '75'],
            ['5:15', '3:55', '9 h 10 min', '550'],
            ['8:00', '0:45', '8 h 45 min', '525'],
          ],
          note: 'Both blocks are converted to minutes, summed, then split back into hours and a remainder, which is why 2:45 plus 1:30 becomes 4 h 15 min rather than 3 h 75 min. The third block stays at zero in each of these examples.',
        },
      ],
      intro: 'The Time Adder sums up to three blocks of hours and minutes and reports the total in hours and minutes. It is the quick way to add call lengths, shift blocks or travel legs without converting everything to minutes by hand.',
      howItWorks: 'Each block is converted to minutes — hours multiplied by 60 plus its own minutes — and the three totals are added together. The sum is then split back into whole hours and leftover minutes, so every 60 minutes becomes one hour. The raw minute total is also reported for payroll and billing systems that want a single figure.',
      example: '2 h 45 min + 1 h 30 min + 45 min = 165 + 90 + 45 = 300 minutes, which is 5 hours 0 minutes. Leave the third block at zero to add just two: 2 h 45 min + 1 h 30 min = 255 minutes, or 4 hours 15 minutes.',
      formulas: [{ label: 'Sum', expression: 'Total minutes = sum(h*60+m), then convert back' }],
      resultExplanations: [
        { resultLabel: 'Total Hours', explanation: 'The combined time in whole hours.' },
        { resultLabel: 'Remaining Minutes', explanation: 'The leftover minutes after the full hours are taken out.' },
        { resultLabel: 'Total Minutes', explanation: 'The combined time expressed as total minutes.' }
      ],
      workflowLinks: [
        { slug: 'time-zone-converter', step: 'Convert the total to another time zone.' },
        { slug: 'weekly-hours-calculator', step: 'Count working hours for project timelines.' }
      ],
      faqs: [
        { q: 'Can I add more than 3 time blocks?', a: 'This calculator takes three blocks. For longer lists, add the total minutes from each run together, or use the weekly timesheet calculator for a whole week of shifts.' },
        { q: 'Does it handle seconds?', a: 'This calculator works with hours and minutes. For seconds precision, use the seconds to time converter.' },
        { q: 'Can I subtract time?', a: 'No. The fields only accept zero or positive values. To find the gap between two clock times, use the work hours calculator with a start and end time.' }
      ],
      related: ['minutes-to-hours-calculator', 'time-zone-converter', 'weekly-hours-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.8, updatedAt: '2026-12-03', title: 'Time Adder - Add Hours and Minutes', description: 'Add two or three blocks of hours and minutes and get the total in hours and minutes, with the carry from minutes to hours shown.' },
  },
  {
    id: 'timezone-converter',
    slug: 'time-zone-converter',
    name: 'Time Zone Converter',
    shortDesc: 'Convert a time between major world time zones.',
    tagline: 'Any time, any zone.',
    category: 'time',
    iconName: 'Globe',
    keywords: ['time zone converter', 'timezone calculator', 'world clock', 'time conversion'],
    kind: 'config',
    config: {
      fields: [
        { id: 'hours', label: 'Hours (0-23)', type: 'number', defaultValue: 10, min: 0, max: 23 },
        { id: 'minutes', label: 'Minutes', type: 'number', defaultValue: 0, min: 0, max: 59 },
        { id: 'sourceOffset', label: 'Source UTC Offset (hrs)', type: 'number', defaultValue: -5, min: -12, max: 14, step: 0.5 },
        { id: 'targetOffset', label: 'Target UTC Offset (hrs)', type: 'number', defaultValue: 0, min: -12, max: 14, step: 0.5 }
      ],
      results: [
        { label: 'Converted Hour (0-23)', formulaCode: 'Math.floor((((hours*60+minutes+(targetOffset-sourceOffset)*60)%1440)+1440)%1440/60)', accent: true },
        { label: 'Converted Minute', formulaCode: '((((hours*60+minutes+(targetOffset-sourceOffset)*60)%60)+60)%60)' },
        { label: 'Hour Difference', formulaCode: 'targetOffset - sourceOffset', suffix: 'hrs' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'Common offsets: EST=-5, CST=-6, MST=-7, PST=-8, GMT=0, CET=+1, JST=+9.',
        'Daylight saving is not detected. Look up the offset each zone is using on the date you are converting.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Converting between fixed UTC offsets',
          columns: ['Time', 'From', 'To', 'Converted'],
          rows: [
            ['10:00', 'UTC−5', 'UTC+0', '15:00'],
            ['10:00', 'UTC−5', 'UTC+2', '17:00'],
            ['10:00', 'UTC−5', 'UTC+9', '00:00'],
            ['18:00', 'UTC+2', 'UTC−5', '11:00'],
            ['23:00', 'UTC+0', 'UTC+9', '08:00'],
          ],
          note: 'The tool adds the difference between the two offsets and wraps the result into a 24-hour day, so 10:00 in New York is 00:00 the next day in Tokyo. Daylight saving is not detected — enter the offset each zone is actually using on that date.',
        },
      ],
      intro: 'The Time Zone Converter shifts a clock time from one UTC offset to another and reports how many hours apart the two zones are. Enter the local time and both offsets to see what the clock reads on the other side, including the cases where the answer rolls into the next day.',
      howItWorks: 'Each offset is measured in hours from UTC, and half-hour zones such as +5.5 are accepted. The calculator adds the target offset, subtracts the source offset, and wraps the answer into a 24-hour day, so a result past midnight comes back as an early-morning hour. Daylight saving is not looked up: offset fields take the value each zone is actually using on that date.',
      example: '10:00 in New York (UTC-5) converted to London (UTC+0) gives 10:00 - (-5) + 0 = 15:00, with a five-hour difference. The same 10:00 in New York sent to Tokyo (UTC+9) adds 14 hours and lands at 00:00 the next day.',
      formulas: [{ label: 'Offset', expression: 'Target = Source + (TargetOffset - SourceOffset), wrapped to 24 h' }],
      resultExplanations: [
        { resultLabel: 'Converted Hour', explanation: 'The hour of the day on the target side, from 0 to 23.' },
        { resultLabel: 'Converted Minute', explanation: 'The minute on the target side. Half-hour offsets will shift this by 30.' },
        { resultLabel: 'Hour Difference', explanation: 'How many hours the target zone is ahead of the source zone. Negative means behind.' }
      ],
      workflowLinks: [
        { slug: 'weekly-hours-calculator', step: 'Schedule meetings across time zones.' },
        { slug: 'sleep-cycle-calculator', step: 'Plan sleep around a target wake time.' }
      ],
      faqs: [
        { q: 'How do I find my UTC offset?', a: 'UTC offset is your hours ahead of or behind UTC. EST is UTC-5, GMT is UTC+0, JST is UTC+9.' },
        { q: 'Does this handle daylight saving?', a: 'Only through the offset you enter. The calculator applies the difference between the two offsets you supply, so add one hour to a zone that is observing daylight saving.' },
        { q: 'Why is the converted time wrong for my city?', a: 'Because the offset entered does not match that date. Zones such as New York are UTC-5 in winter and UTC-4 in summer, so a stale offset is off by an hour.' },
        { q: 'Can I convert between any two zones?', a: 'Yes. Enter the UTC offsets for both source and target zones.' }
      ],
      related: ['weekly-hours-calculator', 'sleep-cycle-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.85, updatedAt: '2026-11-29' },
  },
  {
    id: 'seconds-to-time',
    slug: 'seconds-to-time-calculator',
    name: 'Seconds to Time Converter',
    shortDesc: 'Convert seconds into hours, minutes, and seconds.',
    tagline: 'Break seconds into pieces.',
    category: 'time',
    iconName: 'Timer',
    keywords: ['seconds converter', 'seconds to hours', 'seconds to minutes', 'time converter'],
    kind: 'config',
    config: {
      fields: [
        { id: 'seconds', label: 'Seconds', type: 'number', defaultValue: 3661, min: 0 }
      ],
      results: [
        { label: 'Hours', formulaCode: 'Math.floor(seconds / 3600)', accent: true },
        { label: 'Minutes', formulaCode: 'Math.floor((seconds % 3600) / 60)' },
        { label: 'Seconds', formulaCode: 'seconds % 60' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'One hour = 3,600 seconds. One minute = 60 seconds.',
        'This is useful for video timestamps and athletic performance.',
        'The three outputs always add back up to the seconds you entered.'
      ],
    },
    content: {
      intro: 'The Seconds to Time Converter breaks a raw count of seconds into hours, minutes and seconds. Raw seconds are what stopwatches, video files, logs and fitness apps record; hours and minutes are what people can actually read, so this is the conversion that makes a timestamp usable.',
      howItWorks: 'Whole hours are the seconds divided by 3,600, rounded down. The remainder is then divided by 60 for whole minutes, and whatever is left is the seconds component. Each output is the remainder after the larger unit is taken out, so the three values always rebuild the original input.',
      example: '3,661 seconds: 3,661 / 3,600 = 1 hour, leaving 61 seconds; 61 / 60 = 1 minute, leaving 1 second. The result is 1 hour, 1 minute, 1 second. A 90-second clip is 0 hours, 1 minute, 30 seconds, and 7,200 seconds is exactly 2 hours.',
      formulas: [{ label: 'Convert', expression: 'h = floor(s/3600), m = floor(s%3600/60), sec = s%60' }],
      tables: [
        {
          caption: 'Common second counts as hours, minutes and seconds',
          columns: ['Seconds', 'Hours, minutes, seconds'],
          rows: [
            ['60', '0 h 1 min 0 s'],
            ['300', '0 h 5 min 0 s'],
            ['900', '0 h 15 min 0 s'],
            ['3,600', '1 h 0 min 0 s'],
            ['5,400', '1 h 30 min 0 s'],
            ['7,200', '2 h 0 min 0 s'],
            ['86,400', '24 h 0 min 0 s'],
            ['90,061', '25 h 1 min 1 s'],
          ],
          note: 'Each row is the input run through the same three remainders the calculator uses, so the components always add back to the original count. 86,400 seconds is exactly one 24-hour day.',
        },
      ],
      resultExplanations: [
        { resultLabel: 'Hours', explanation: 'The whole hours component.' },
        { resultLabel: 'Minutes', explanation: 'The remaining minutes after extracting hours.' },
        { resultLabel: 'Seconds', explanation: 'The remaining seconds after extracting hours and minutes.' }
      ],
      workflowLinks: [
        { slug: 'minutes-to-hours-calculator', step: 'Convert the minutes component further.' },
        { slug: 'time-zone-converter', step: 'Apply the converted time across zones.' }
      ],
      faqs: [
        { q: 'How many seconds are in an hour?', a: '3,600 seconds (60 minutes x 60 seconds).' },
        { q: 'Can I convert hours to seconds?', a: 'Yes. Multiply hours by 3,600, minutes by 60, then add all together.' },
        { q: 'Why does the minutes value stop at 59?', a: 'Because 60 seconds is carried into a full minute and 60 minutes into a full hour. Each output shows only what is left after the bigger unit is removed.' },
        { q: 'What is this useful for?', a: 'Video editing, athletic timing, scheduling, and any context where time is measured in raw seconds.' }
      ],
      related: ['minutes-to-hours-calculator', 'time-zone-converter'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.7, updatedAt: '2026-11-29' },
  },
  {
    id: 'minutes-to-hours',
    slug: 'minutes-to-hours-calculator',
    name: 'Minutes to Hours Calculator',
    shortDesc: 'Convert minutes to hours and minutes.',
    tagline: 'Minutes into hours instantly.',
    category: 'time',
    iconName: 'Clock',
    keywords: ['minutes to hours', 'convert minutes', 'minutes converter', 'time conversion'],
    kind: 'config',
    config: {
      fields: [
        { id: 'minutes', label: 'Minutes', type: 'number', defaultValue: 150, min: 0 }
      ],
      results: [
        { label: 'Hours', formulaCode: 'Math.floor(minutes / 60)', accent: true },
        { label: 'Remaining Minutes', formulaCode: 'minutes % 60' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'One hour = 60 minutes.',
        'For payroll, decimal hours are minutes divided by 60: 2 h 30 min = 2.5 hours.',
        'The hours are rounded down, so nothing is lost: the leftover minutes carry the remainder.'
      ],
    },
    content: {
      intro: 'The Minutes to Hours Calculator converts a total number of minutes into whole hours plus leftover minutes, and into the decimal hours that payroll and billing systems use. Those are two different answers to the same question, which is why timesheets and invoices disagree unless the conversion is done the same way on both sides.',
      howItWorks: 'There are 60 minutes in an hour. Whole hours are the minutes divided by 60 and rounded down; the leftover minutes are the remainder. Decimal hours are the minutes divided by 60 and kept as a fraction, so 90 minutes is 1.5 decimal hours but 1 hour 30 minutes. For payroll, the decimal figure is usually rounded to two places, which is why 20 minutes appears as 0.33 and not 0.3333.',
      example: '150 minutes is 2 hours 30 minutes, or 2.5 decimal hours. 90 minutes is 1 hour 30 minutes, or 1.5. 20 minutes is 0 hours 20 minutes, or 0.3333 decimal hours, usually paid as 0.33. 480 minutes is exactly 8 hours either way.',
      formulas: [{ label: 'Convert', expression: 'h = floor(m/60), rem = m%60' }],
      resultExplanations: [
        { resultLabel: 'Hours', explanation: 'The whole hours portion.' },
        { resultLabel: 'Remaining Minutes', explanation: 'The leftover minutes after extracting full hours.' }
      ],
      workflowLinks: [
        { slug: 'seconds-to-time-calculator', step: 'Break down the minutes component further into seconds.' },
        { slug: 'weekly-hours-calculator', step: 'Add up the hours across a working week.' }
      ],
      faqs: [
        { q: 'How many hours is 90 minutes?', a: '1 hour 30 minutes, or 1.5 decimal hours. The whole hours are rounded down and the 30 minutes are carried as the remainder.' },
        { q: 'How many hours is 20 minutes?', a: '0.3333 decimal hours, or one third of an hour. As hours and minutes it is 0 hours 20 minutes, and payroll usually records it as 0.33.' },
        { q: 'How do I convert minutes to decimal hours?', a: 'Divide the minutes by 60. 45 minutes is 0.75, 30 minutes is 0.5, and 10 minutes is 0.1667. Round to two decimals for a timesheet.' },
        { q: 'How many minutes are in 8 hours?', a: '8 × 60 = 480 minutes. A standard workday is 480 minutes, or 480 minutes minus any unpaid break.' },
        { q: 'Why is 100 minutes not 1 hour?', a: 'Because 100 minutes is 1 hour 40 minutes. Whole hours are 100 ÷ 60 = 1 remainder 40, so the leftover 40 minutes cannot be dropped.' },
        { q: 'How do I add up a timesheet?', a: 'Convert each entry to decimal hours, add the decimals, then multiply by the hourly rate. Converting back to hours and minutes at the end keeps the total readable.' },
        { q: 'Does this handle seconds?', a: 'No, it works in whole minutes. For seconds, divide them by 60 first or use the seconds-to-time calculator, which breaks a duration into all three units.' },
      ],
      tables: [
        {
          caption: 'Minutes converted to hours and minutes, and to decimal hours',
          columns: ['Minutes', 'Hours and minutes', 'Decimal hours'],
          rows: [
            ['15', '15 min', '0.25'],
            ['20', '20 min', '0.3333'],
            ['25', '25 min', '0.4167'],
            ['30', '30 min', '0.5'],
            ['35', '35 min', '0.5833'],
            ['40', '40 min', '0.6667'],
            ['45', '45 min', '0.75'],
            ['50', '50 min', '0.8333'],
            ['55', '55 min', '0.9167'],
            ['60', '1 h 00 min', '1'],
            ['75', '1 h 15 min', '1.25'],
            ['90', '1 h 30 min', '1.5'],
            ['100', '1 h 40 min', '1.6667'],
            ['120', '2 h 00 min', '2'],
            ['150', '2 h 30 min', '2.5'],
            ['180', '3 h 00 min', '3'],
            ['240', '4 h 00 min', '4'],
            ['300', '5 h 00 min', '5'],
            ['480', '8 h 00 min', '8'],
          ],
          note: 'The hours-and-minutes form never rounds away a minute. The decimal form is minutes ÷ 60 and is what a timesheet totals.',
        },
        {
          caption: 'Payroll decimal chart, 1 to 60 minutes',
          columns: ['Minutes', 'Decimal hours', 'Minutes', 'Decimal hours'],
          rows: [
            ['1', '0.0167', '31', '0.5167'],
            ['2', '0.0333', '32', '0.5333'],
            ['3', '0.05', '33', '0.55'],
            ['4', '0.0667', '34', '0.5667'],
            ['5', '0.0833', '35', '0.5833'],
            ['6', '0.1', '36', '0.6'],
            ['7', '0.1167', '37', '0.6167'],
            ['8', '0.1333', '38', '0.6333'],
            ['9', '0.15', '39', '0.65'],
            ['10', '0.1667', '40', '0.6667'],
            ['11', '0.1833', '41', '0.6833'],
            ['12', '0.2', '42', '0.7'],
            ['13', '0.2167', '43', '0.7167'],
            ['14', '0.2333', '44', '0.7333'],
            ['15', '0.25', '45', '0.75'],
            ['16', '0.2667', '46', '0.7667'],
            ['17', '0.2833', '47', '0.7833'],
            ['18', '0.3', '48', '0.8'],
            ['19', '0.3167', '49', '0.8167'],
            ['20', '0.3333', '50', '0.8333'],
            ['21', '0.35', '51', '0.85'],
            ['22', '0.3667', '52', '0.8667'],
            ['23', '0.3833', '53', '0.8833'],
            ['24', '0.4', '54', '0.9'],
            ['25', '0.4167', '55', '0.9167'],
            ['26', '0.4333', '56', '0.9333'],
            ['27', '0.45', '57', '0.95'],
            ['28', '0.4667', '58', '0.9667'],
            ['29', '0.4833', '59', '0.9833'],
            ['30', '0.5', '60', '1'],
          ],
          note: 'Read across for the minute value and its decimal equivalent. Payroll systems commonly round to two decimals, so 1 minute is 0.02 and 7 minutes is 0.12.',
        },
        {
          caption: 'Common work shifts in hours, minutes and decimal hours',
          columns: ['Shift', 'Minutes', 'Decimal hours'],
          rows: [
            ['4 hours', '240', '4.0'],
            ['6 hours', '360', '6.0'],
            ['7.5 hours', '450', '7.5'],
            ['8 hours', '480', '8.0'],
            ['9 hours', '540', '9.0'],
            ['10 hours', '600', '10.0'],
            ['12 hours', '720', '12.0'],
          ],
          note: 'A 7.5-hour shift is 7 hours 30 minutes, not 7 hours 50 minutes. The half-hour is the most common source of timesheet error.',
        },
      ],
      related: ['seconds-to-time-calculator', 'weekly-hours-calculator', 'hours-to-minutes-calculator', 'decimal-hours-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.7, updatedAt: '2026-12-06', title: 'Minutes to Hours - H:M and Decimal Hours', description: 'Convert minutes to hours and minutes, and to decimal hours for payroll, with a full 1-60 minute decimal chart.' },
  },
  {
    id: 'hours-until',
    slug: 'hours-until-calculator',
    name: 'Hours Until Calculator',
    shortDesc: 'Calculate hours between now and a future time.',
    tagline: 'How many hours until then?',
    category: 'time',
    iconName: 'Timer',
    keywords: ['hours until', 'time until', 'countdown hours', 'hours between times'],
    kind: 'config',
    config: {
      fields: [
        { id: 'currentHour', label: 'Current Hour (0-23)', type: 'number', defaultValue: 14, min: 0, max: 23 },
        { id: 'currentMinute', label: 'Current Minute', type: 'number', defaultValue: 0, min: 0, max: 59 },
        { id: 'targetHour', label: 'Target Hour (0-23)', type: 'number', defaultValue: 6, min: 0, max: 23 },
        { id: 'targetMinute', label: 'Target Minute', type: 'number', defaultValue: 0, min: 0, max: 59 },
        { id: 'daysAhead', label: 'Days Ahead', type: 'number', defaultValue: 1, min: 0, max: 30 }
      ],
      results: [
        { label: 'Hours Until', formulaCode: 'Math.floor(Math.max(0, targetHour*60+targetMinute+daysAhead*1440-currentHour*60-currentMinute)/60)', suffix: 'hrs', accent: true },
        { label: 'Remaining Minutes', formulaCode: 'Math.max(0, targetHour*60+targetMinute+daysAhead*1440-currentHour*60-currentMinute)%60', suffix: 'min' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'Set days ahead to 0 for a target later today.',
        'Add a day for each midnight the target sits beyond. If the target has already passed, the countdown stops at zero.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Time until 06:00 tomorrow',
          columns: ['Current time', 'Hours until'],
          rows: [
            ['09:00', '21 h 0 min'],
            ['12:00', '18 h 0 min'],
            ['14:00', '16 h 0 min'],
            ['18:00', '12 h 0 min'],
            ['22:00', '8 h 0 min'],
          ],
          note: 'The target is shifted forward by one day (1,440 minutes) and the current time is subtracted, then the result is split into hours and a remainder. Set days ahead to 0 for a target later today; if the target has already passed, the countdown stops at zero rather than going negative.',
        },
      ],
      intro: 'The Hours Until Calculator counts the time between now and a target clock time, adding a number of whole days ahead so it can reach beyond midnight. It answers questions such as how long until a flight, a meeting, a deadline or tomorrow morning.',
      howItWorks: 'Both times are converted to minutes after midnight. The target is pushed forward by 24 hours for each day ahead, then the current time is subtracted. The total is split into whole hours and remaining minutes and never goes below zero: once a countdown has finished it reports 0 hours 0 minutes instead of a negative time.',
      example: 'At 14:00 with a target of 06:00 tomorrow: (360 + 1,440) - 840 = 960 minutes, which is 16 hours 0 minutes. Setting the same 06:00 target with 0 days ahead gives 0 hours 0 minutes, because 06:00 today has already passed.',
      formulas: [{ label: 'Hours', expression: 'Minutes until = max(0, target + daysAhead x 1440 - now)' }],
      resultExplanations: [
        { resultLabel: 'Hours Until', explanation: 'The whole hours remaining until the target time.' },
        { resultLabel: 'Remaining Minutes', explanation: 'The leftover minutes after extracting full hours.' }
      ],
      workflowLinks: [
        { slug: 'sleep-cycle-calculator', step: 'Plan sleep around your target wake time.' },
        { slug: 'add-days-to-date', step: 'Work out the calendar date of the deadline.' }
      ],
      faqs: [
        { q: 'What if the target time has already passed?', a: 'The countdown stops at 0 hours 0 minutes. Set the target to a future time, or add a day ahead if the target is tomorrow.' },
        { q: 'What if the target is later today?', a: 'Leave days ahead at 0. From 14:00 to 18:30 the same day is 4 hours 30 minutes, with nothing added.' },
        { q: 'Can I use this for deadlines?', a: 'Yes. Enter the deadline hour and minute as the target, and add a day ahead for each midnight between now and then.' },
        { q: 'Does it handle multi-day differences?', a: 'Yes, up to 30 days ahead. 06:00 two days from now is 40 hours after 14:00 today, because two 24-hour days are added before the subtraction.' }
      ],
      related: ['minutes-to-hours-calculator', 'sleep-cycle-calculator', 'add-days-to-date'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.7, updatedAt: '2026-12-03' },
  },
  {
    id: 'weekly-hours',
    slug: 'weekly-hours-calculator',
    name: 'Weekly Hours Calculator',
    shortDesc: 'Track total hours worked per week.',
    tagline: 'Your weekly hour count.',
    category: 'time',
    iconName: 'Clock',
    keywords: ['weekly hours calculator', 'hours worked', 'weekly time tracker', 'work hours'],
    kind: 'config',
    config: {
      fields: [
        { id: 'mon', label: 'Monday', type: 'number', defaultValue: 8, min: 0, max: 24 },
        { id: 'tue', label: 'Tuesday', type: 'number', defaultValue: 8, min: 0, max: 24 },
        { id: 'wed', label: 'Wednesday', type: 'number', defaultValue: 8, min: 0, max: 24 },
        { id: 'thu', label: 'Thursday', type: 'number', defaultValue: 8, min: 0, max: 24 },
        { id: 'fri', label: 'Friday', type: 'number', defaultValue: 8, min: 0, max: 24 },
        { id: 'sat', label: 'Saturday', type: 'number', defaultValue: 0, min: 0, max: 24 },
        { id: 'sun', label: 'Sunday', type: 'number', defaultValue: 0, min: 0, max: 24 }
      ],
      results: [
        { label: 'Total Hours', formulaCode: 'mon+tue+wed+thu+fri+sat+sun', suffix: 'hrs', accent: true },
        { label: 'Daily Average', formulaCode: '(mon+tue+wed+thu+fri+sat+sun)/7', suffix: 'hrs/day' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'A standard full-time week is 40 hours.',
        'The daily average divides by all 7 days, so a 40-hour Monday-to-Friday week averages 5.71 hours per day.',
        'Decimals are accepted, so 7.5 is a half-day.'
      ],
    },
    content: {
      intro: 'The Weekly Hours Calculator adds up the hours worked on each day of a seven-day week and reports both the weekly total and the average per day. It suits timesheet checks, part-time schedules, shift work and anyone tracking overtime or a second job.',
      howItWorks: 'Enter the hours worked from Monday through Sunday; decimals are accepted. The calculator sums all seven entries for the weekly total, then divides that total by 7 for the daily average, including days with no work at all. That makes the average a picture of the whole week rather than of the days you were on shift.',
      example: 'Five 8-hour weekdays plus a 4-hour Saturday: 8 + 8 + 8 + 8 + 8 + 0 + 4 = 44 hours. The daily average is 44 / 7 = 6.29 hours per day, not the 7.33 you would get by dividing across the six days actually worked.',
      formulas: [{ label: 'Sum', expression: 'Total = sum of all 7 days' }],
      resultExplanations: [
        { resultLabel: 'Total Hours', explanation: 'The total hours worked across all 7 days.' },
        { resultLabel: 'Daily Average', explanation: 'Average hours per day across the full week, including days off.' }
      ],
      workflowLinks: [
        { slug: 'work-hours-calculator', step: 'Convert weekly hours into an annual salary.' },
        { slug: 'work-hours-per-year-calculator', step: 'Turn the weekly total into annual hours.' }
      ],
      faqs: [
        { q: 'What is a standard work week?', a: 'A standard work week is 40 hours, typically Monday through Friday. Anything above that is usually overtime.' },
        { q: 'Does this include overtime?', a: 'It totals all hours. If your standard is 40 hours, any excess is overtime.' },
        { q: 'Why is the average divided by seven?', a: 'Because the week is seven days long, including days off. A 40-hour Monday-to-Friday schedule averages 5.71 hours per day; divide by the days you actually worked yourself if you want that figure instead.' },
        { q: 'Can I use this for part-time work?', a: 'Yes. Enter the actual hours for each day, regardless of full-time or part-time status.' },
        { q: 'How many hours is a working year?', a: 'A 40-hour week over 52 weeks is 2,080 hours, which is the figure payroll systems often use. Real paid hours are lower once public holidays and paid leave are removed: a 40-hour week with 20 days of leave and 10 public holidays is about 1,840 hours.' }
      ],
      tables: [
        {
          caption: 'Weekly hours converted to annual hours, overtime, and a daily average',
          columns: ['Hours per week', 'Annual hours (x52)', 'Overtime per week (over 40)', 'Overtime per year', 'Average per day (÷7)'],
          rows: [
            ['20', '1,040', '0', '0', '2.86'],
            ['30', '1,560', '0', '0', '4.29'],
            ['35', '1,820', '0', '0', '5.00'],
            ['40', '2,080', '0', '0', '5.71'],
            ['45', '2,340', '5', '260', '6.43'],
            ['50', '2,600', '10', '520', '7.14'],
            ['60', '3,120', '20', '1,040', '8.57'],
          ],
          note: 'Annual hours are the weekly total x 52 with no allowance for leave or public holidays, so they are an upper bound. The overtime column compares against a 40-hour standard, which is a common full-time benchmark rather than a legal definition; check your own contract for the threshold that applies.',
        },
      ],
      related: ['work-hours-calculator', 'work-hours-per-year-calculator', 'minutes-to-hours-calculator', 'decimal-hours-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.75, updatedAt: '2026-11-28', title: 'Weekly Hours Calculator - Total Hours Worked', description: 'Add up the hours you worked on each day of the week to get your weekly total, the average per day, and the hours that count as overtime.' },
  },
  {
    id: 'sleep-hours',
    slug: 'sleep-hours-calculator',
    name: 'Sleep Hours Calculator',
    shortDesc: 'Calculate total sleep from bedtime to wake time.',
    tagline: 'How much did you actually sleep?',
    category: 'time',
    iconName: 'Moon',
    keywords: ['sleep hours', 'how many hours did i sleep', 'sleep time calculator', 'sleep duration'],
    kind: 'config',
    config: {
      fields: [
        { id: 'bedHour', label: 'Bedtime Hour (0-23)', type: 'number', defaultValue: 23, min: 0, max: 23 },
        { id: 'bedMinute', label: 'Bedtime Minute', type: 'number', defaultValue: 30, min: 0, max: 59 },
        { id: 'wakeHour', label: 'Wake Hour (0-23)', type: 'number', defaultValue: 7, min: 0, max: 23 },
        { id: 'wakeMinute', label: 'Wake Minute', type: 'number', defaultValue: 0, min: 0, max: 59 }
      ],
      results: [
        { label: 'Sleep Hours', formulaCode: 'Math.floor(((wakeHour*60+wakeMinute)-(bedHour*60+bedMinute)+(((wakeHour*60+wakeMinute)<=(bedHour*60+bedMinute))?1440:0))/60)', suffix: 'hrs', accent: true },
        { label: 'Sleep Minutes', formulaCode: '(((wakeHour*60+wakeMinute)-(bedHour*60+bedMinute)+(((wakeHour*60+wakeMinute)<=(bedHour*60+bedMinute))?1440:0))%60)', suffix: 'min' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'Most adults need 7-9 hours of sleep.',
        'Track your sleep duration over a week to find your average.',
        'The result measures time in bed, which is usually 10-20 minutes longer than time asleep.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Hours in bed for a 07:00 wake-up',
          columns: ['Bedtime', 'Wake time', 'Time in bed'],
          rows: [
            ['22:00', '07:00', '9 h 0 min'],
            ['23:00', '07:00', '8 h 0 min'],
            ['23:30', '07:00', '7 h 30 min'],
            ['00:00', '07:00', '7 h 0 min'],
            ['01:00', '07:00', '6 h 0 min'],
          ],
          note: 'The calculator adds 1,440 minutes whenever the wake time is earlier in the day than the bedtime, which is how a single clock face spans midnight. The figure is time in bed; most people fall asleep 10–20 minutes after lying down.',
        },
      ],
      intro: 'The Sleep Hours Calculator measures the time between when you went to bed and when you got up, expressed in hours and minutes. It is useful for checking whether a night met your target and for spotting patterns across a week of late finishes.',
      howItWorks: 'Both clock times are converted to minutes after midnight and the bedtime is subtracted from the wake time. If the wake time is earlier than or equal to bedtime, the calculator adds 24 hours so the result crosses midnight correctly. The total is then split into whole hours and leftover minutes.',
      example: 'Bedtime 23:30 and wake time 07:00: 420 - 1,410 = -990, so 1,440 minutes are added for 450 minutes, which is 7 hours 30 minutes. A 01:15 bedtime with a 09:00 wake-up is 465 minutes, or 7 hours 45 minutes.',
      formulas: [{ label: 'Sleep', expression: 'Sleep = Wake - Bedtime (+ 24h if needed)' }],
      resultExplanations: [
        { resultLabel: 'Sleep Hours', explanation: 'The whole hours of sleep.' },
        { resultLabel: 'Sleep Minutes', explanation: 'The remaining minutes of sleep.' }
      ],
      workflowLinks: [
        { slug: 'sleep-cycle-calculator', step: 'Plan sleep around your target wake time.' },
        { slug: 'sleep-debt-calculator', step: 'Check if you are accumulating a deficit.' }
      ],
      faqs: [
        { q: 'How many hours of sleep do adults need?', a: 'Most adults need 7-9 hours per night. Individual needs vary with age, health and activity level.' },
        { q: 'Does this include time to fall asleep?', a: 'This measures the time in bed. Actual sleep time is typically 10-20 minutes less.' },
        { q: 'What if bedtime and wake time are the same?', a: 'The calculator assumes a full day has passed and returns 24 hours 0 minutes, so enter two different times for a real night.' },
        { q: 'Can I use this for naps?', a: 'Yes. Enter the nap start and end times to get the duration, including naps that cross midnight.' }
      ],
      related: ['sleep-cycle-calculator', 'sleep-debt-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.75, updatedAt: '2026-11-29' },
  },
  {
    id: 'add-days-to-date',
    slug: 'add-days-to-date',
    name: 'Add Days to Date Calculator',
    shortDesc: 'Find the date after adding a number of days.',
    tagline: 'Jump forward in time.',
    category: 'time',
    iconName: 'Calendar',
    keywords: ['add days to date', 'date calculator', 'future date', 'what date is'],
    kind: 'config',
    config: {
      fields: [
        { id: 'startYear', label: 'Start Year', type: 'number', defaultValue: 2026, min: 1900, max: 2100 },
        { id: 'startMonth', label: 'Start Month (1-12)', type: 'number', defaultValue: 1, min: 1, max: 12 },
        { id: 'startDay', label: 'Start Day', type: 'number', defaultValue: 15, min: 1, max: 31 },
        { id: 'daysToAdd', label: 'Days to Add (negative to go back)', type: 'number', defaultValue: 45, min: -3650, max: 36500 }
      ],
      results: [
        { label: 'Result Month', formulaCode: 'new Date(startYear,startMonth-1,startDay+daysToAdd).getMonth()+1', accent: true, valueLabels: ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] },
        { label: 'Result Day', formulaCode: 'new Date(startYear,startMonth-1,startDay+daysToAdd).getDate()' },
        { label: 'Result Year', formulaCode: 'new Date(startYear,startMonth-1,startDay+daysToAdd).getFullYear()', noGrouping: true }
      ],
      formulaDescription: 'undefined',
      tips: [
        'The calculator handles month and year rollovers automatically.',
        'Enter a negative day count to count backwards.',
        'The start date is day 0, so adding 1 day gives the next day.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Adding days to 15 January 2026',
          columns: ['Days added', 'Resulting date'],
          rows: [
            ['0', '2026-01-15'],
            ['1', '2026-01-16'],
            ['30', '2026-02-14'],
            ['45', '2026-03-01'],
            ['180', '2026-07-14'],
            ['365', '2027-01-15'],
          ],
          note: 'The calculator hands the start date plus the day count to the browser date object, which rolls months and years forward correctly, including 29 February in leap years. A negative count moves backwards by the same rule.',
        },
      ],
      intro: 'The Add Days to Date Calculator finds the calendar date a set number of days before or after a starting date. It rolls across month and year boundaries for you, including the shorter February of a non-leap year.',
      howItWorks: 'The starting date and the day offset are handed to the browser calendar handling, which counts real days rather than assuming 30-day months. Month, day and year are entered as plain numbers, and the year can be anything from 1900 to 2100. A negative offset counts backwards, and the starting day itself counts as day zero.',
      example: 'Starting 15 January 2026 and adding 45 days lands on 1 March 2026: January takes 16 of those days, February contributes 28, and 1 day falls into March. Subtracting 45 days from the same start gives 1 December 2025.',
      formulas: [{ label: 'Date', expression: 'New Date = Start Date + Days' }],
      resultExplanations: [
        { resultLabel: 'Result Month', explanation: 'The month of the resulting date.' },
        { resultLabel: 'Result Day', explanation: 'The day of the month of the resulting date.' },
        { resultLabel: 'Result Year', explanation: 'The year of the resulting date, which changes when the offset crosses New Year.' }
      ],
      workflowLinks: [
        { slug: 'hours-until-calculator', step: 'Find the hours until the resulting date.' },
        { slug: 'weekly-hours-calculator', step: 'Plan the working weeks around a future deadline.' }
      ],
      faqs: [
        { q: 'Does it handle leap years?', a: 'Yes. The date conversion uses real month lengths, so 29 February appears whenever the resulting year is a leap year.' },
        { q: 'Can I subtract days?', a: 'Yes. Enter a negative number, such as -30, to find the date a month earlier.' },
        { q: 'Does the result include the starting day?', a: 'No. The start date is day 0, so adding 1 day gives the next day and adding 0 returns the date you entered.' },
        { q: 'What happens if the start day does not exist in that month?', a: 'The date rolls forward. Entering 31 February resolves to 3 March, or 2 March in a leap year.' }
      ],
      related: ['hours-until-calculator', 'weekly-hours-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.75, updatedAt: '2026-11-29' },
  },
  {
    id: 'work-hours-per-year',
    slug: 'work-hours-per-year-calculator',
    name: 'Work Hours Per Year Calculator',
    shortDesc: 'Estimate your annual working hours.',
    tagline: 'Your annual work total.',
    category: 'time',
    iconName: 'Calendar',
    keywords: ['work hours per year', 'annual hours', 'yearly work hours', 'hours worked per year'],
    kind: 'config',
    config: {
      fields: [
        { id: 'weeklyHours', label: 'Weekly Hours', type: 'number', defaultValue: 40, min: 0, max: 80 },
        { id: 'vacationWeeks', label: 'Vacation Weeks', type: 'number', defaultValue: 2, min: 0, max: 12 },
        { id: 'holidays', label: 'Paid Holidays (days)', type: 'number', defaultValue: 10, min: 0, max: 30 }
      ],
      results: [
        { label: 'Hours Per Year', formulaCode: 'weeklyHours*52-vacationWeeks*weeklyHours-holidays*8', suffix: 'hrs', accent: true },
        { label: 'Days Per Year', formulaCode: '(weeklyHours*52-vacationWeeks*weeklyHours-holidays*8)/8', suffix: 'days' }
      ],
      formulaDescription: 'undefined',
      tips: [
        'A 40-hour week with typical leave lands around 1,900-2,000 hours a year.',
        'Use this to compare job offers or to price freelance time.',
        'Holidays are counted as 8-hour days.'
      ],
    },
    content: {
      tables: [
        {
          caption: 'Paid hours a year with 2 weeks of leave and 10 holidays',
          columns: ['Weekly hours', 'Hours per year', 'Days per year'],
          rows: [
            ['35', '1,670', '208.75'],
            ['40', '1,920', '240'],
            ['45', '2,170', '271.25'],
          ],
          note: 'The calculator subtracts vacation weeks × weekly hours and holidays × 8 hours from 52 full weeks. A 40-hour week with no leave is 2,080 hours; the deductions here bring it to 1,920, which is the figure to quote when comparing salaried offers.',
        },
      ],
      intro: 'The Work Hours Per Year Calculator estimates how many hours you really work in a year once vacation weeks and public holidays are removed. It turns a weekly schedule into an annual figure you can compare across job offers, contracts or freelance rates.',
      howItWorks: 'The starting point is 52 weeks at your weekly hours. Each vacation week removes one week of hours, and each holiday removes 8 hours, the length of a standard working day. The remainder is divided by 8 to express the same total as eight-hour days, so the two results always agree.',
      example: '40 hours a week with 2 vacation weeks and 10 holidays: 40 x 52 = 2,080 hours, minus 80 vacation hours and 80 holiday hours, leaves 1,920 hours. That is 240 eight-hour days of work.',
      formulas: [{ label: 'Annual', expression: 'Hours = (Weekly x 52) - (VacationWeeks x Weekly) - (Holidays x 8)' }],
      resultExplanations: [
        { resultLabel: 'Hours Per Year', explanation: 'Your estimated annual working hours after vacation and holidays.' },
        { resultLabel: 'Days Per Year', explanation: 'The same total expressed as eight-hour working days.' }
      ],
      workflowLinks: [
        { slug: 'weekly-hours-calculator', step: 'Track the weekly hours that feed this estimate.' },
        { slug: 'hourly-to-annual-salary-calculator', step: 'Turn the annual hours into a salary comparison.' }
      ],
      faqs: [
        { q: 'How many work hours in a year?', a: 'A full-time year is about 2,080 hours before leave (40 hours x 52 weeks), and roughly 1,900-2,000 after vacation and holidays.' },
        { q: 'Does this include overtime?', a: 'Enter your actual weekly hours including overtime for an accurate annual total.' },
        { q: 'Why are holidays fixed at 8 hours?', a: 'Because a public holiday removes one standard working day. If your normal day is longer or shorter, adjust the holiday count or subtract the difference yourself.' },
        { q: 'How do part-time hours compare?', a: 'Part-time at 20 hours a week gives 1,040 hours before leave, so 920 hours with two vacation weeks and ten holidays.' }
      ],
      related: ['weekly-hours-calculator', 'hourly-to-annual-salary-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.7, updatedAt: '2026-11-29' },
  },
  {
    id: 'timesheet',
    slug: 'time-card-calculator',
    name: 'Weekly Timesheet Calculator',
    shortDesc: 'Total weekly shift hours, overtime, unpaid breaks, and estimated gross pay.',
    tagline: 'Add up a week of shifts and separate regular from overtime hours.',
    category: 'time',
    iconName: 'Clock',
    keywords: ['timesheet calculator', 'time card calculator', 'weekly time card', 'weekly hours and pay', 'overtime hours calculator'],
    kind: 'custom',
    componentId: 'TimesheetCalculator',
    content: {
      tables: [
        {
          caption: 'Weekly pay at $20 an hour with overtime after 40 hours',
          columns: ['Total hours', 'Regular', 'Overtime', 'Gross pay'],
          rows: [
            ['35', '35', '0', '$700'],
            ['40', '40', '0', '$800'],
            ['45', '40', '5', '$950'],
            ['50', '40', '10', '$1,100'],
          ],
          note: 'Hours up to the threshold are paid at the base rate and anything above it at 1.5×, which is the calculation the tool performs on the summed shift hours. Breaks are deducted from each shift before the weekly total is taken.',
        },
      ],
      intro: 'The Weekly Timesheet Calculator totals up to seven daily shifts, subtracts unpaid breaks, and estimates regular hours, overtime, and gross pay. Overnight shifts are supported by treating an end time earlier than the start as the following day.',
      howItWorks: 'Each shift duration is calculated in minutes, adjusted for a midnight crossing, and reduced by the unpaid break. Weekly hours up to the entered threshold are paid at the base rate; additional hours use the overtime multiplier.',
      example: 'Five 09:00-17:00 shifts with 30-minute unpaid breaks total 37.5 hours; at 20 per hour, estimated gross pay is 750. A 45-hour week with a 40-hour threshold and 1.5 overtime multiplier estimates 950.',
      formulas: [
        { label: 'Shift Hours', expression: '(End − Start, plus 24 hours if overnight − unpaid break) / 60' },
        { label: 'Gross Pay', expression: '(Regular hours × rate) + (Overtime hours × rate × multiplier)' },
      ],
      resultExplanations: [
        { resultLabel: 'Weekly Total', explanation: 'The sum of each completed shift after unpaid breaks are removed.' },
        { resultLabel: 'Estimated Gross Pay', explanation: 'A simple estimate using your entered weekly overtime threshold and multiplier, before taxes or other deductions.' },
      ],
      workflowLinks: [
        { slug: 'work-hours-calculator', step: 'Calculate a single shift in more detail.' },
        { slug: 'salary-to-hourly-calculator', step: 'Compare an hourly rate with an annual salary.' },
      ],
      faqs: [
        { q: 'Does the timesheet handle overnight shifts?', a: 'Yes. If an end time is earlier than the start time, the calculator treats the shift as crossing midnight.' },
        { q: 'How is overtime calculated?', a: 'This tool applies overtime only to weekly hours above your entered threshold. Legal rules vary by location and may also count daily overtime.' },
        { q: 'Should I subtract paid breaks?', a: 'No. Enter only unpaid break minutes; paid breaks remain part of the hours worked.' },
        { q: 'What if the break is longer than the shift?', a: 'The calculator shows a validation message rather than producing a negative shift duration.' },
      ],
      related: ['minutes-to-hours-calculator', 'work-hours-calculator', 'weekly-hours-calculator', 'salary-to-hourly-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.8, updatedAt: '2026-12-03' },
  },
  {
    id: 'unix-timestamp',
    slug: 'unix-timestamp-converter',
    name: 'Unix Timestamp Converter',
    shortDesc: 'Convert Unix epoch seconds or milliseconds to UTC ISO 8601 strings and local browser dates.',
    tagline: 'Translate epoch timestamps into readable human date formats instantly.',
    category: 'time',
    iconName: 'Clock',
    keywords: ['unix timestamp converter', 'epoch converter', 'unix time converter', 'epoch to date', 'timestamp to date', 'epoch timestamp'],
    kind: 'custom',
    componentId: 'UnixTimestampCalculator',
    content: {
      tables: [
        {
          caption: 'Well-known Unix timestamps in UTC',
          columns: ['Unix seconds', 'UTC date and time'],
          rows: [
            ['0', '1970-01-01T00:00:00Z'],
            ['1000000000', '2001-09-09T01:46:40Z'],
            ['1234567890', '2009-02-13T23:31:30Z'],
            ['1700000000', '2023-11-14T22:13:20Z'],
            ['2000000000', '2033-05-18T03:33:20Z'],
          ],
          note: 'Unix time counts seconds since 00:00:00 UTC on 1 January 1970, ignoring leap seconds. Multiply by 1,000 for milliseconds. These values are exact; the local-time display in the tool depends on your browser time zone.',
        },
      ],
      intro: 'The Unix Timestamp Converter translates Unix epoch time (the number of seconds or milliseconds elapsed since January 1, 1970 UTC) into standard ISO 8601 UTC date-time representations and localized browser time.',
      howItWorks: 'The numeric epoch input is validated against valid JavaScript date ranges (-100,000,000 to +100,000,000 days). Seconds are scaled by 1,000 into milliseconds. A UTC ISO string is generated alongside local time adjusted for your browser time zone and daylight-saving offset.',
      example: 'A timestamp of 1700000000 seconds converts to 2023-11-14T22:13:20.000Z in UTC and provides the corresponding local time for your region.',
      formulas: [
        { label: 'Milliseconds to Seconds', expression: 'Seconds = Floor(Milliseconds / 1000)' },
        { label: 'Epoch Time Basis', expression: 'Elapsed time since 1970-01-01T00:00:00.000Z' },
      ],
      resultExplanations: [
        { resultLabel: 'UTC ISO 8601', explanation: 'The universal, standardized date and time string in UTC without timezone bias.' },
        { resultLabel: 'Local browser time', explanation: 'The date and time formatted for your device current timezone and locale.' },
      ],
      workflowLinks: [
        { slug: 'date-difference-calculator', step: 'Calculate elapsed days, months, and years between converted dates.' },
        { slug: 'days-until-calculator', step: 'Count down to an upcoming timestamp milestone.' },
      ],
      faqs: [
        { q: 'What is Unix epoch time?', a: 'Unix time is a system for tracking time as a single running count of seconds that have passed since 00:00:00 UTC on 1 January 1970 (the Unix epoch).' },
        { q: 'What is the Year 2038 problem?', a: 'Older 32-bit systems store timestamps as signed 32-bit integers, which overflow on 19 January 2038. Modern 64-bit platforms and this browser tool support dates billions of years in the future.' },
        { q: 'How do I know if my timestamp is in seconds or milliseconds?', a: '10-digit timestamps (e.g. 1700000000) are in seconds; 13-digit timestamps (e.g. 1700000000000) are in milliseconds.' },
      ],
      related: ['date-difference-calculator', 'time-card-calculator', 'days-until-calculator'],
    },
    seo: { status: 'index', reviewStatus: 'reviewed', priority: 0.8, updatedAt: '2026-11-29' },
  }
];
