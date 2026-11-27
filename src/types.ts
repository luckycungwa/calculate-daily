export type CalculatorId = string;

export type CalculatorCategory =
  | 'math'
  | 'finance'
  | 'health'
  | 'conversion'
  | 'time'
  | 'construction'
  | 'food'
  | 'fitness'
  | 'tech'
  | 'science'
  | 'daily'
  | 'misc'
  | 'all';

/**
 * One choice in a `select` field. The value is a number so that `formulaCode`
 * keeps receiving numbers for every field and never has to branch on strings.
 */
export interface ConfigFieldOption {
  label: string;
  value: number;
}

export interface ConfigField {
  id: string;
  label: string;
  type: 'number' | 'select';
  /**
   * Required when `type` is `'select'`: the choices offered.
   * `defaultValue` must match one of the option values.
   */
  options?: ConfigFieldOption[];
  defaultValue: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  prefix?: string;
  suffix?: string;
}

export interface ConfigResult {
  label: string;
  formulaCode: string;
  prefix?: string;
  suffix?: string;
  accent?: boolean;
  /**
   * Text to show instead of the raw number, indexed by value. A result that
   * answers a yes/no question ("Is Prime?") should read "Yes"/"No", not "1"/"0".
   * Values outside the list fall back to the normal number formatting.
   */
  valueLabels?: string[];
  /** Show the number without thousands separators, for values such as years. */
  noGrouping?: boolean;
}

export interface ConfigCalculatorSpec {
  fields: ConfigField[];
  results: ConfigResult[];
  formulaDescription: string;
  tips?: string[];
}

/**
 * The listing/search projection of a calculator.
 *
 * Everything a directory card, a search result, a related-links list, or a
 * category page needs — and nothing that only the calculator page needs.
 * `content` (prose, FAQs, sources) and `config` (formula spec) are deliberately
 * absent: they are the bulk of the catalogue and are loaded per content area
 * only when a calculator page actually renders.
 */
export type CalculatorSummary = Pick<
  CalculatorMeta,
  | 'id'
  | 'slug'
  | 'name'
  | 'shortDesc'
  | 'tagline'
  | 'category'
  | 'iconName'
  | 'badge'
  | 'featured'
  | 'keywords'
  | 'kind'
  | 'seo'
>;

/** The minimum a directory card needs — used by the home page's curated lists. */
export type CalculatorCardModel = Pick<
  CalculatorSummary,
  'id' | 'slug' | 'name' | 'shortDesc' | 'category' | 'iconName' | 'badge'
>;

export interface FaqItem {
  q: string;
  a: string;
}

export interface FormulaSource {
  label: string;
  expression: string;
  note?: string;
}

export interface WorkflowLink {
  slug: string;
  step: string;
  label?: string;
}

export interface ResultExplanation {
  resultLabel: string;
  explanation: string;
}

/**
 * A reference table of real figures - tax bands, tariff rates, worked values.
 *
 * This exists because a data table is the one part of a page a template cannot
 * manufacture: either the numbers are specific and true, or the table is empty
 * padding. Pages without one read as interchangeable however many words they
 * carry, so tables are the preferred way to make a page worth its own URL.
 *
 * Values are pre-formatted strings rather than numbers. They are published
 * figures and calculated results together, formatted for reading ("R17,820",
 * "355.56 c"), and a shared number formatter would imply a common provenance
 * the rows do not have.
 */
export interface ContentTable {
  /** Section heading. Should say what the table contains, not just repeat the tool name. */
  caption: string;
  /** Column headers. The first column is the row label and is left-aligned. */
  columns: string[];
  /** One array of cells per row, in `columns` order. */
  rows: string[][];
  /** Effective date, source, or the assumptions the figures rest on. */
  note?: string;
}

export interface ToolContent {
  intro: string;
  howItWorks: string;
  example: string;
  faqs: FaqItem[];
  tables?: ContentTable[];
  related?: string[];
  sources?: FormulaSource[];
  formulas?: FormulaSource[];
  workflowLinks?: WorkflowLink[];
  resultExplanations?: ResultExplanation[];
}

export type SeoStatus = 'index' | 'noindex';

export type ReviewStatus = 'pending' | 'reviewed';

export interface CalculatorMeta {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  tagline: string;
  category: CalculatorCategory;
  iconName: string;
  badge?: string;
  keywords?: string[];
  isDailyChallenge?: boolean;
  featured?: boolean;
  kind: 'custom' | 'config' | 'converter';
  componentId?: string;
  config?: ConfigCalculatorSpec;
  unitGroup?: string;
  content: ToolContent;
  seo?: {
    status?: SeoStatus;
    reviewStatus?: ReviewStatus;
    priority?: number;
    /** Real date (YYYY-MM-DD) of the last meaningful content change. Feeds <lastmod>. */
    updatedAt?: string;
    /**
     * Search-facing <title> override. Defaults to the tool name. Use it when the
     * query people actually type ("online scientific calculator") is not the
     * name we want as the page H1.
     */
    title?: string;
    /** Search-facing meta description override. Defaults to `shortDesc`. */
    description?: string;
  };
}

export interface CategoryMeta {
  id: Exclude<CalculatorCategory, 'all' | 'ai'>;
  label: string;
  description: string;
  /**
   * Optional longer introduction rendered on the category page below the
   * heading. Category pages that list only a handful of tools are otherwise
   * one-line pages, so this is where the category earns its place in search:
   * what the tools have in common, how the maths is done, and where the models
   * stop being a good guide. Keep it specific to the category.
   */
  intro?: string;
}

export interface CalculationHistoryItem {
  id: string;
  calculatorName: string;
  summary: string;
  timestamp: number;
}

export interface GuideSection {
  heading: string;
  body: string[];
  list?: string[];
  callout?: string;
}

export interface Guide {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  category: CalculatorCategory;
  iconName: string;
  keywords?: string[];
  content: {
    hook: string;
    sections: GuideSection[];
    conclusion: string;
  };
  faqs: FaqItem[];
  embeddedCalculators: string[];
  relatedCalculators: string[];
  relatedGuides?: string[];
  seo?: {
    status?: SeoStatus;
    reviewStatus?: ReviewStatus;
    priority?: number;
    /** Real date (YYYY-MM-DD) of the last meaningful content edit. Feeds <lastmod>. */
    updatedAt?: string;
    /** Search-facing <title> override. Defaults to the guide name. */
    title?: string;
    /** Search-facing meta description override. Defaults to `shortDesc`. */
    description?: string;
  };
  publishedAt: string;
}