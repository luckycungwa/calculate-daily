import React from 'react';
import { Code2, ExternalLink, Globe, LayoutGrid } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Link } from '../lib/router';
import { ReviewByline } from '../components/common/ReviewByline';

/**
 * The widgets page.
 *
 * The calculators already have per-page embed code, but there was no single
 * page a publisher, teacher, blogger or SA finance site could point at. This is
 * that page: what the widget is, how to add it, and which tools are worth
 * embedding. It is the only realistic way this site earns external links, so
 * it is written for a non-technical reader and links to every embeddable tool.
 */
const WIDGETS = [
  {
    slug: 'eskom-tariff-calculator',
    name: 'Eskom Tariff Calculator',
    blurb: '2026/27 Homepower and Homelight rates: energy, network and fixed daily charges, VAT, and the real cost per kWh.',
  },
  {
    slug: 'south-africa-paye-calculator',
    name: 'South Africa PAYE Calculator',
    blurb: 'SARS 2026/27 brackets, rebates and medical credits - the most embedded South African finance tool here.',
  },
  {
    slug: 'south-africa-uif-calculator',
    name: 'South Africa UIF Calculator',
    blurb: 'Contributions at the R17,712 ceiling and the statutory Income Replacement Rate.',
  },
  {
    slug: 'mortgage-calculator',
    name: 'Home Loan & Mortgage Calculator',
    blurb: 'Payment, total interest and an amortisation schedule, in the currency you pick.',
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    blurb: 'Growth over time with regular deposits, the Rule of 72, and a worked example.',
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    blurb: 'Percent of a number, percent change, and what percent one value is of another.',
  },
  {
    slug: 'loan-payment-calculator',
    name: 'Loan EMI & Monthly Payment Calculator',
    blurb: 'The monthly instalment on any fixed-rate loan, with the total interest.',
  },
  {
    slug: 'bmi-calculator',
    name: 'BMI Calculator',
    blurb: 'The most linked health tool on the site, with the category bands explained.',
  },
  {
    slug: 'savings-goal-calculator',
    name: 'Daily Savings Goal Calculator',
    blurb: 'Breaks a savings target into a daily, weekly and monthly deposit pace.',
  },
  {
    slug: 'tip-calculator',
    name: 'Tip & Bill Splitter',
    blurb: 'Tip percentages and an even split for the table, with the bill rounded per person.',
  },
  {
    slug: 'temperature-converter',
    name: 'Temperature Converter',
    blurb: 'Celsius, Fahrenheit and Kelvin with a conversion table for common values.',
  },
  {
    slug: 'fuel-cost-calculator',
    name: 'Fuel Cost Calculator',
    blurb: 'What a journey costs in fuel, per trip and per kilometre, with a South African fuel price page.',
  },
  {
    slug: 'south-africa-transfer-duty-calculator',
    name: 'South Africa Transfer Duty Calculator',
    blurb: 'The SARS transfer duty table applied to a property purchase price.',
  },
];

export const WidgetsPage: React.FC = () => {
  usePageMeta({
    title: 'Free Calculator Widgets for Your Website',
    description:
      'Embed any Total Calculation calculator on your site, blog or finance page. Free iframe widget, no signup, keeps a link back to the full tool.',
    canonicalPath: '/widgets',
  });

  const steps = [
    {
      title: 'Open the tool you want',
      body: 'Every calculator page carries an "Embed this calculator" panel with the code ready to copy. Pick the page that matches what your readers need.',
    },
    {
      title: 'Copy the snippet',
      body: 'The snippet is a plain iframe plus a small height script. Paste it into your page HTML - in WordPress, switch the block to "Custom HTML" and paste it there.',
    },
    {
      title: 'Keep the link',
      body: 'The frame carries a visible link back to the full calculator on this site. Leave it in place: it is how readers get the worked examples, and it is the condition of free use.',
    },
  ];

  const faqs = [
    {
      q: 'Is the widget really free?',
      a: 'Yes. There is no charge, no account and no email address required. The widget is the same tool that runs on this site.',
    },
    {
      q: 'Do I need to write any code?',
      a: 'Only a standard iframe, which most page builders accept as a block. If your editor does not allow iframes, link to the calculator page instead - the link is welcome too.',
    },
    {
      q: 'Will it slow my page down?',
      a: 'No. The frame loads lazily, and the calculator runs in the browser, so your server does no calculation work at all.',
    },
    {
      q: 'Can I use it on a commercial site?',
      a: 'Yes. Embed the calculator on a site you own or one you have permission to publish on. Do not resell the widget as your own, and do not hide the attribution link.',
    },
    {
      q: 'Which calculator should I embed for a South African audience?',
      a: 'The PAYE, UIF and transfer duty calculators are built on the SARS and Department of Employment and Labour tables with the date they were checked, which is what South African finance pages and payroll blogs link to.',
    },
    {
      q: 'Can you build a custom calculator for my site?',
      a: 'Send the details through the contact page with the calculation and the fields you need. Custom work is quoted separately and the result is hosted here so you keep the embed.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <Badge variant="outline" className="text-[11px] font-mono">
          <Code2 className="w-3 h-3 mr-1 text-primary dark:text-primary-tint" />
          Embed
        </Badge>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Free Calculator Widgets for Your Website
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Put any of these calculators inside a page you already write for. No signup, no charge, no
          calculation running on your server - and the link back to the full tool stays in the frame.
        </p>
      </div>

      <ReviewByline updatedAt="2026-11-14" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map((s, i) => (
          <div
            key={s.title}
            className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
          >
            <div className="font-mono text-[11px] text-primary dark:text-primary-tint mb-2">STEP {i + 1}</div>
            <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">{s.title}</h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-2">{s.body}</p>
          </div>
        ))}
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
            <LayoutGrid className="w-4 h-4" />
            <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Tools worth embedding</h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            These are the pages other sites link to most. Each one has its own embed panel with the code
            ready to copy, and a full page behind it with the formula, the worked example and the FAQs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {WIDGETS.map((w) => (
              <Link
                key={w.slug}
                to={`/calculators/${w.slug}`}
                className="group flex items-start gap-3 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-primary-tint dark:hover:border-primary-tint transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{w.name}</div>
                  <div className="text-[11px] text-zinc-500 mt-1 leading-relaxed">{w.blurb}</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-primary-tint shrink-0 mt-1" />
              </Link>
            ))}
          </div>
          <div className="pt-2">
            <Link to="/calculators">
              <Button variant="outline" size="sm" className="text-xs">
                Browse all 300 calculators
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
            <Globe className="w-4 h-4" />
            <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
              For South African publishers and finance sites
            </h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            The South African tools here are built on published source tables rather than memory: PAYE on
            the SARS income tax rates for the 2026/27 tax year, UIF on the Department of Employment and
            Labour limits and the statutory Income Replacement Rate, and transfer duty on the SARS rate
            table in force from 1 April 2026. Each page states the date the figures were checked, and each
            one is an estimate for general information rather than tax advice. If you write about
            payroll, personal finance or property in South Africa, these are the widgets to embed - and
            the pages they point to are the ones that carry the dates and the sources.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { slug: 'south-africa-paye-calculator', label: 'PAYE calculator' },
              { slug: 'south-africa-uif-calculator', label: 'UIF calculator' },
              { slug: 'south-africa-transfer-duty-calculator', label: 'Transfer duty calculator' },
            ].map((l) => (
              <Link
                key={l.slug}
                to={`/calculators/${l.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary dark:text-primary-tint hover:underline"
              >
                {l.label}
                <ExternalLink className="w-3 h-3" />
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-4">
          <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950"
              >
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{f.q}</h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1.5">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Need a specific calculator embedded, or a build for your own site? Send the details through the{' '}
            <Link to="/contact" className="text-primary dark:text-primary-tint hover:underline">
              contact page
            </Link>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
