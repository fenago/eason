import { useId, type ReactNode } from 'react';

interface BaseProps {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  /** Span both columns in the two-column form grid */
  wide?: boolean;
}

function Wrap({ id, label, required, hint, wide, children }: BaseProps & { id: string; children: ReactNode }) {
  return (
    <div className={`field ${wide ? 'field--wide' : ''}`.trim()}>
      <label htmlFor={id} className="field__label">
        {label}
        {required ? (
          <>
            <span aria-hidden="true"> *</span>
            <span className="visually-hidden"> (required)</span>
          </>
        ) : null}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TextField(
  props: BaseProps & { type?: 'text' | 'email' | 'tel' | 'url' | 'number' | 'date'; autoComplete?: string; placeholder?: string; min?: string; max?: string },
) {
  const id = useId();
  const { name, required, type = 'text', autoComplete, placeholder, hint, min, max } = props;
  return (
    <Wrap {...props} id={id}>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        min={min}
        max={max}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="field__control"
      />
    </Wrap>
  );
}

export function TextArea(props: BaseProps & { rows?: number; maxLength?: number }) {
  const id = useId();
  const { name, required, rows = 5, hint, maxLength = 4000 } = props;
  return (
    <Wrap {...props} id={id} wide={props.wide ?? true}>
      <textarea
        id={id}
        name={name}
        required={required}
        rows={rows}
        maxLength={maxLength}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="field__control"
      />
    </Wrap>
  );
}

export function Select(props: BaseProps & { options: readonly string[]; placeholder?: string }) {
  const id = useId();
  const { name, required, options, placeholder = 'Choose one', hint } = props;
  return (
    <Wrap {...props} id={id}>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="field__control"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrap>
  );
}

export function Checkbox({ name, label, required, value = 'yes' }: { name: string; label: ReactNode; required?: boolean; value?: string }) {
  const id = useId();
  return (
    <div className="field field--wide field--check">
      <input id={id} type="checkbox" name={name} value={value} required={required} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
