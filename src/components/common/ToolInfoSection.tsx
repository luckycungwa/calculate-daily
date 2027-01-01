import React from 'react';
import {
  BookOpen,
  HelpCircle,
  Lightbulb,
  PlayCircle,
  ArrowRight,
  FunctionSquare,
  GitBranch,
  Info,
  FileText,
  Table2,
} from 'lucide-react';
import { CalculatorCategory, ToolContent } from '../../types';
import { getGuidesByCategory } from '../../data/guides';
import { getCalculatorLink } from '../../data/catalogLinks';
import { getIcon } from './iconMap';
import { Link } from '../../lib/router';
import { Card, CardContent } from '../ui/card';
import { ConversionReference } from './ConversionReference';
import { ReviewByline } from './ReviewByline';

interface ToolInfoSectionProps {
  content: ToolContent;
  currentSlug: string;
  /** Present on unit converter pages: the unit pair the tool opens with. */
  converter?: { unitGroup: string; from: string; to: string };
  /** ISO date of the last real content change, shown in the review byline. */
  updatedAt?: string;
  category: CalculatorCategory;
}

export const ToolInfoSection: React.FC<ToolInfoSectionProps> = ({
  content,
  currentSlug,
  converter,
  updatedAt,
  category,
}) => {
  const related = (content.related || [])
    .map((slug) => {
      const link = getCalculatorLink(slug);
      return link ? { slug, ...link } : undefined;
    })
    .filter((c): c is { slug: string; name: string; iconName: string; shortDesc: string } => Boolean(c))
    .filter((c) => c.slug !== currentSlug);

  const guides = getGuidesByCategory(category)
    .filter((guide) => guide.seo?.status === 'index' && guide.seo?.reviewStatus === 'reviewed')
    .slice(0, 2);

  const workflow = (content.workflowLinks || [])
    .map((w) => ({ ...w, meta: getCalculatorLink(w.slug) }))
    .filter((w) => w.meta && w.slug !== currentSlug);

  return (
    <div className="space-y-5">
      <ReviewByline updatedAt={updatedAt} />

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
            <BookOpen className="w-4 h-4" />
            <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">What This Calculator Does</h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{content.intro}</p>
        </CardContent>
      </Card>

      {converter && (
        <ConversionReference unitGroup={converter.unitGroup} from={converter.from} to={converter.to} />
      )}

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
            <Lightbulb className="w-4 h-4" />
            <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">How It Works</h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{content.howItWorks}</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
            <PlayCircle className="w-4 h-4" />
            <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Example</h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{content.example}</p>
        </CardContent>
      </Card>

      {content.tables?.map((table, tIdx) => (
        <Card key={`table-${tIdx}`}>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
              <Table2 className="w-4 h-4" />
              <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">{table.caption}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800">
                    {table.columns.map((col, idx) => (
                      <th
                        key={idx}
                        scope="col"
                        className={`py-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500 ${
                          idx === 0 ? 'pr-4 text-left' : 'pl-3 text-right'
                        }`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-b border-zinc-100 dark:border-zinc-800/60">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={
                            cIdx === 0
                              ? 'py-2 pr-4 text-zinc-900 dark:text-zinc-100'
                              : 'py-2 pl-3 text-right font-mono font-bold text-zinc-900 dark:text-zinc-100'
                          }
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {table.note && (
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">{table.note}</p>
            )}
          </CardContent>
        </Card>
      ))}

      {content.formulas && content.formulas.length > 0 && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
              <FunctionSquare className="w-4 h-4" />
              <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Formula</h2>
            </div>
            <div className="space-y-3">
              {content.formulas.map((f, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950"
                >
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
                    {f.label}
                  </div>
                  <code className="block font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    {f.expression}
                  </code>
                  {f.note && <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">{f.note}</p>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {content.resultExplanations && content.resultExplanations.length > 0 && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
              <Info className="w-4 h-4" />
              <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Reading the Results</h2>
            </div>
            <div className="space-y-3">
              {content.resultExplanations.map((r, idx) => (
                <div key={idx} className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{r.resultLabel}</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1.5">{r.explanation}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {content.sources && content.sources.length > 0 && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
              <FileText className="w-4 h-4" />
              <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Sources and References</h2>
            </div>
            <ul className="space-y-3">
              {content.sources.map((source, idx) => (
                <li
                  key={idx}
                  className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950"
                >
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{source.label}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {source.expression}
                  </p>
                  {source.note && (
                    <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{source.note}</p>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-500">
              References identify the method or data behind this calculator. Where a standard or tariff changes, the
              current edition applies, and the assumptions stated above take precedence over a remembered figure.
            </p>
          </CardContent>
        </Card>
      )}

      {guides.length > 0 && (
        <Card>
          <CardContent className="p-6 space-y-3">
            <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
              <BookOpen className="w-4 h-4" />
              <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Read the Related Guide</h2>
            </div>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Go beyond the result with practical explanations, assumptions and examples for this topic.
            </p>
            <ul className="space-y-2">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    to={`/guides/${guide.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline dark:text-primary-tint"
                  >
                    {guide.name} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {workflow.length > 0 && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
              <GitBranch className="w-4 h-4" />
              <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Continue the Workflow</h2>
            </div>
            <div className="space-y-3">
              {workflow.map((w, idx) => {
                const Icon = getIcon(w.meta!.iconName);
                return (
                  <Link
                    key={idx}
                    to={`/calculators/${w.slug}`}
                    className="flex items-start gap-3 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-primary-tint dark:hover:border-primary-tint transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-md bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary dark:text-primary-tint" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                        {w.meta!.name}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-0.5 leading-relaxed">{w.step}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-primary-tint shrink-0 mt-1" />
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-primary dark:text-primary-tint">
            <HelpCircle className="w-4 h-4" />
            <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {content.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950"
              >
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{faq.q}</h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1.5">{faq.a}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {related.length > 0 && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Related Calculators</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {related.map((c) => {
                const Icon = getIcon(c.iconName);
                return (
                  <Link
                    key={c.slug}
                    to={`/calculators/${c.slug}`}
                    className="flex items-center gap-3 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-primary-tint dark:hover:border-primary-tint transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-md bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary dark:text-primary-tint" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                        {c.name}
                      </div>
                      <div className="text-[11px] text-zinc-500 truncate">{c.shortDesc}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-primary-tint shrink-0" />
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};