import { useEffect, useRef, type ChangeEvent } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  readOnly?: boolean;
  error?: string | null;
}

export function Editor({
  value,
  onChange,
  placeholder = 'Enter your Mermaid diagram code here...',
  className,
  readOnly = false,
  error,
}: EditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    // Reset height to get accurate scrollHeight
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [value]);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">
          Mermaid Code
        </h2>
        {error && (
          <span className="text-xs text-destructive">
            {error}
          </span>
        )}
      </div>

      <div className="relative flex-1">
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          readOnly={readOnly}
          className={cn(
            'min-h-full resize-none font-mono text-sm',
            'scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent',
            error && 'border-destructive focus-visible:ring-destructive',
            className
          )}
          spellCheck={false}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Lines: {value.split('\n').length} | Characters: {value.length}
        </span>
        <span className="font-mono">
          Press Ctrl+S to save
        </span>
      </div>
    </div>
  );
}
