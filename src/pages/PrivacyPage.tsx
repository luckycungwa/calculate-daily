import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { Badge } from '../components/ui/badge';

export const PrivacyPage: React.FC = () => {
  usePageMeta({
    title: 'Privacy Policy',
    description:
      'How Total Calculation handles calculator inputs, browser storage, analytics, advertising cookies, third-party services, and your privacy rights.',
    canonicalPath: '/privacy',
  });

  const sections = [
    {
      title: 'Calculator Inputs',
      body: 'The built-in calculator formulas run in your browser. The calculation logic does not send the values you enter to Total Calculation servers. If you choose to save a result, its summary is stored in your browser; copying or sharing a result uses your device clipboard.',
    },
    {
      title: 'Browser Storage',
      body: 'Total Calculation stores your theme and currency preferences and the calculation summaries you choose to save in browser local storage. These entries remain on your device unless your browser or an extension synchronizes them. Clear them through the site controls where available or your browser settings. The site sets no cookies of its own; everything it remembers about your preferences lives in local storage on your device.',
    },
    {
      title: 'Data Retention',
      body: 'A saved summary or preference stays in your browser until you delete it or clear site data, and Total Calculation keeps no copy of it. The site does not maintain a visitor database, an account record, or a profile of you. Server and security logs produced when a page is served are held by the hosting provider for its own operational period; they are not exported into a separate analytics store by this site. Advertising and analytics identifiers, where those features are enabled, are retained by the provider under its own policies rather than by Total Calculation.',
    },
    {
      title: 'Optional Analytics',
      body: 'Analytics is optional and off unless a measurement ID is configured for the deployment. When it is enabled, the site sends page-view events containing the page path, page title, and page URL without its query string. Analytics is only enabled in deployments that already handle any consent the law requires before those events are collected; when the measurement ID is absent, nothing is sent.',
    },
    {
      title: 'Advertising and Cookies',
      body: 'Where advertising is enabled on a deployment, ads are labelled as advertising and ad units are served by Google AdSense (publisher ID pub-8180440849942257) and by Google-certified partners. Google, as a third-party vendor, uses cookies to serve ads based on your prior visits to this website and other websites. Google\'s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and other sites on the internet. These cookies are set and read by Google and its partners, not by Total Calculation, and the values you type into a calculator are never sent to an advertiser or used to target an ad. While advertising is switched off, no advertising cookie is set by this site.',
    },
    {
      title: 'Your Advertising Choices',
      body: 'You can turn off personalised advertising in Google Ads Settings at google.com/settings/ads, and you can opt out of third-party vendors\' use of cookies for personalised advertising at aboutads.info/choices or, in Europe, youronlinechoices.eu. Where advertising is enabled and the law requires prior consent for advertising cookies, such as in the European Economic Area, the United Kingdom, and Switzerland, a Google-certified consent management platform collects your choice before those cookies are set, and you can change or withdraw that choice at any time from the consent control shown on the page. No advertising is enabled on this deployment until that consent control is in place.',
    },
    {
      title: 'Third-Party Services',
      body: 'Fonts are served from this site\'s own domain, so loading a page does not contact Google Fonts or any other font provider. The currency converter requests reference exchange rates from open.er-api.com; the request uses a fixed USD base and does not include the amount or currencies you select. Where analytics or advertising is enabled, the relevant provider is contacted as described above. These providers receive the ordinary connection information needed to serve the request, such as an IP address and user agent, and their handling of it is governed by their own policies.',
    },
    {
      title: 'Your Rights',
      body: 'Depending on where you live, you may have the right to ask what personal information is held about you, to have it corrected or deleted, to object to or restrict its use, to withdraw consent you have given, and to complain to a regulator. In South Africa the supervisory authority is the Information Regulator, established under the Protection of Personal Information Act; in the European Economic Area and the United Kingdom it is your national data protection authority. Because the calculators run in your browser and no account is created, most of what this site holds about you is limited to browser storage you control and logs held by the hosting provider. Send a request to 44tagstudios@gmail.com and it will be answered within the period the applicable law allows. A request about data held by Google as an advertising or analytics provider is handled through the Google controls linked above.',
    },
    {
      title: 'Children',
      body: 'This is a general-audience reference site and it is not directed at children. It creates no accounts and asks for no name, email address, or date of birth, and it does not knowingly collect personal information from a child. Calculator inputs stay in the browser and are not transmitted. No personalised advertising is intended for children, and where advertising is enabled the consent control described above applies before any advertising cookie is set. If you believe a child\'s personal information has reached us, email 44tagstudios@gmail.com so it can be removed.',
    },
    {
      title: 'Changes to This Policy',
      body: 'This policy is reviewed whenever the site changes what it collects or which services it uses. The "Last updated" date at the top of this page changes whenever the text changes, and a revised policy is published here before any new collection begins. Earlier versions are not archived publicly; if you need the version that applied on a particular date, email 44tagstudios@gmail.com.',
    },
    {
      title: 'Who operates this site',
      body: 'Total Calculation is built and operated by 44Tag Studios, a web design studio in Johannesburg, South Africa. The studio is the data controller for the information described here and answers privacy questions at 44tagstudios@gmail.com.',
    },
    {
      title: 'Accounts, Logs, and Hosting',
      body: 'An account is not required and no profile is created for you. The hosting provider processes standard request and security logs when pages are served, which typically include your IP address, user agent, and the requested path. Advertising and analytics identifiers are covered in the sections above. If new tracking or advertising technology is introduced, this policy is updated before it is enabled.',
    },
    {
      title: 'Contact',
      body: 'For privacy questions, use the contact details on the Contact page. Data handling questions are answered by 44Tag Studios at 44tagstudios@gmail.com.',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center space-y-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <Badge variant="outline" className="text-[11px] font-mono">
          <ShieldCheck className="w-3 h-3 mr-1 text-primary dark:text-primary-tint" />
          Legal
        </Badge>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Privacy Policy
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Last updated: November 28, 2026
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((s) => (
          <div key={s.title} className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">{s.title}</h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-2">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};