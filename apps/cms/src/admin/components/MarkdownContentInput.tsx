import { useField } from '@strapi/strapi/admin';
import type { ChangeEvent, ReactNode } from 'react';

type MarkdownContentInputProps = {
  disabled?: boolean;
  hint?: ReactNode;
  label?: ReactNode;
  name: string;
  placeholder?: string;
  required?: boolean;
};

function getPreviewLines(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function renderPreviewLine(line: string, index: number) {
  if (/^#{1,6}\s+/.test(line)) {
    const text = line.replace(/^#{1,6}\s+/, '');
    return (
      <strong key={`${line}-${index}`} className="avenir-markdown-content__preview-heading">
        {text}
      </strong>
    );
  }

  if (/^[-*]\s+/.test(line)) {
    return (
      <div key={`${line}-${index}`} className="avenir-markdown-content__preview-line">
        &bull; {line.replace(/^[-*]\s+/, '')}
      </div>
    );
  }

  if (/^\d+\.\s+/.test(line)) {
    return (
      <div key={`${line}-${index}`} className="avenir-markdown-content__preview-line">
        {line}
      </div>
    );
  }

  if (/^>\s+/.test(line)) {
    return (
      <blockquote
        key={`${line}-${index}`}
        className="avenir-markdown-content__preview-quote"
      >
        {line.replace(/^>\s+/, '')}
      </blockquote>
    );
  }

  return (
    <p key={`${line}-${index}`} className="avenir-markdown-content__preview-paragraph">
      {line}
    </p>
  );
}

export default function MarkdownContentInput({
  disabled,
  hint,
  label,
  name,
  placeholder,
  required,
}: MarkdownContentInputProps) {
  const { value, error, onChange } = useField<string>(name);
  const textValue = value ?? '';
  const previewLines = getPreviewLines(textValue);
  const id = `markdown-content-${name}`;

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onChange(name, event.target.value);
  }

  return (
    <div className="avenir-markdown-content">
      <style>
        {`
          .avenir-markdown-content {
            --amc-bg: #ffffff;
            --amc-bg-muted: #f6f6f9;
            --amc-border: #dcdce4;
            --amc-text: #32324d;
            --amc-text-muted: #666687;
            --amc-focus: #4945ff;
            --amc-danger: #d02b20;
            display: grid;
            gap: 8px;
          }

          @media (prefers-color-scheme: dark) {
            .avenir-markdown-content {
              --amc-bg: #181826;
              --amc-bg-muted: #1f1f33;
              --amc-border: #4a4a6a;
              --amc-text: #f6f6f9;
              --amc-text-muted: #c0c0cf;
              --amc-focus: #7b79ff;
              --amc-danger: #ff7b72;
            }
          }

          .avenir-markdown-content__label,
          .avenir-markdown-content__hint,
          .avenir-markdown-content__error,
          .avenir-markdown-content__preview-title {
            font-size: 12px;
          }

          .avenir-markdown-content__label {
            color: var(--amc-text);
            font-weight: 600;
          }

          .avenir-markdown-content__textarea {
            background: var(--amc-bg);
            border: 1px solid var(--amc-border);
            border-radius: 4px;
            color: var(--amc-text);
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
            font-size: 13px;
            line-height: 1.55;
            max-height: 520px;
            min-height: 360px;
            overflow: auto;
            padding: 12px;
            resize: vertical;
            width: 100%;
          }

          .avenir-markdown-content__textarea:focus {
            border-color: var(--amc-focus);
            outline: 2px solid color-mix(in srgb, var(--amc-focus) 24%, transparent);
            outline-offset: 0;
          }

          .avenir-markdown-content__textarea::placeholder {
            color: var(--amc-text-muted);
          }

          .avenir-markdown-content__textarea:disabled {
            background: var(--amc-bg-muted);
            color: var(--amc-text-muted);
          }

          .avenir-markdown-content__hint {
            color: var(--amc-text-muted);
          }

          .avenir-markdown-content__error {
            color: var(--amc-danger);
          }

          .avenir-markdown-content__preview {
            background: var(--amc-bg-muted);
            border: 1px solid var(--amc-border);
            border-radius: 4px;
            color: var(--amc-text);
            max-height: 320px;
            overflow-y: auto;
            padding: 12px;
          }

          .avenir-markdown-content__preview-title {
            color: var(--amc-text-muted);
            font-weight: 600;
            margin-bottom: 8px;
          }

          .avenir-markdown-content__preview-heading {
            color: var(--amc-text);
            display: block;
            margin-bottom: 8px;
          }

          .avenir-markdown-content__preview-line,
          .avenir-markdown-content__preview-paragraph {
            color: var(--amc-text);
            margin: 0 0 6px;
            white-space: normal;
            word-break: break-word;
          }

          .avenir-markdown-content__preview-quote {
            border-left: 3px solid var(--amc-border);
            color: var(--amc-text);
            margin: 0 0 8px;
            padding-left: 10px;
          }
        `}
      </style>
      <label htmlFor={id} className="avenir-markdown-content__label">
        {label}
        {required ? ' *' : ''}
      </label>
      <textarea
        id={id}
        aria-describedby={hint ? `${id}-hint` : undefined}
        aria-invalid={Boolean(error)}
        disabled={disabled}
        className="avenir-markdown-content__textarea"
        onChange={handleChange}
        placeholder={placeholder ?? '# Heading\n\nPaste Markdown here...'}
        rows={18}
        style={error ? { borderColor: 'var(--amc-danger)' } : undefined}
        value={textValue}
      />
      {hint ? (
        <div id={`${id}-hint`} className="avenir-markdown-content__hint">
          {hint}
        </div>
      ) : null}
      {error ? <div className="avenir-markdown-content__error">{error}</div> : null}
      <div
        aria-live="polite"
        className="avenir-markdown-content__preview"
      >
        <div className="avenir-markdown-content__preview-title">Preview</div>
        {previewLines.length > 0 ? (
          previewLines.map(renderPreviewLine)
        ) : (
          <p className="avenir-markdown-content__preview-paragraph">
            Markdown preview appears after you paste content.
          </p>
        )}
      </div>
    </div>
  );
}
