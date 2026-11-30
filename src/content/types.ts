/**
 * Shared content-model types. Content modules (src/content/*.ts) and the components that render them both
 * import from here, so copy never depends on component implementation files.
 * Types used by a single content module + its page stay next to that module.
 */

/* ------------------------------------------------------------------------------------------------
 * Form field definitions — rendered by src/components/forms/Field.tsx.
 * ---------------------------------------------------------------------------------------------- */

/** Props shared by every form field definition. */
export interface FieldBase {
  /** Visible label text. */
  label: string;
  /** Submitted field name — becomes a key of the form payload. */
  name: string;
  required?: boolean;
  /** Help text rendered under the control and linked via aria-describedby. */
  hint?: string;
  /** Span both columns in the two-column form grid. */
  wide?: boolean;
}

export type TextInputType = 'text' | 'email' | 'tel' | 'url' | 'number' | 'date';

/** A single-line `<input>`. */
export interface TextFieldDef extends FieldBase {
  type?: TextInputType;
  autoComplete?: string;
  placeholder?: string;
  min?: string;
  max?: string;
}

/** A multi-line `<textarea>`. */
export interface TextAreaDef extends FieldBase {
  rows?: number;
  maxLength?: number;
}

/** A `<select>` with a disabled placeholder option. */
export interface SelectDef extends FieldBase {
  options: readonly string[];
  placeholder?: string;
}

/** Short privacy note rendered under a form: `{before}<Link to="/privacy">{linkLabel}</Link>{after}` */
export interface PrivacyNote {
  before: string;
  linkLabel: string;
  after: string;
}

/* ------------------------------------------------------------------------------------------------
 * Legal documents — /privacy and /terms.
 * ---------------------------------------------------------------------------------------------- */

export interface LegalListItem {
  /** Optional bold lead-in, e.g. "Hosting logs." */
  term?: string;
  text: string;
}

export interface LegalSection {
  /** Anchor id for the in-page table of contents. */
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: LegalListItem[];
  /** Paragraphs rendered after the list. */
  after?: string[];
  link?: { label: string; to: string };
}

export interface LegalDoc {
  eyebrow: string;
  title: string;
  lede: string;
  /** Human-readable date, e.g. "November 30, 2026". */
  lastUpdated: string;
  /** ISO date (YYYY-MM-DD) for the `<time dateTime>` attribute. */
  lastUpdatedIso: string;
  reviewNote: string;
  sections: LegalSection[];
}
