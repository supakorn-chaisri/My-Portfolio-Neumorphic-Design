import React from "react";

interface NeumorphicTextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const NeumorphicTextArea = React.forwardRef<HTMLTextAreaElement, NeumorphicTextAreaProps>(
  ({ label, error, className = "", id, rows = 4, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex flex-col gap-2 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-[14px] font-medium text-outline uppercase tracking-widest pl-1"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          className={`bg-surface text-on-surface font-medium px-4 py-3 rounded-xl neumorphic-inset focus:outline-none focus:shadow-[0_0_8px_rgba(70,94,123,0.4)] transition-all duration-300 w-full resize-none ${className}`}
          {...props}
        />
        {error && <span className="text-[12px] text-error font-medium pl-1">{error}</span>}
      </div>
    );
  }
);

NeumorphicTextArea.displayName = "NeumorphicTextArea";
