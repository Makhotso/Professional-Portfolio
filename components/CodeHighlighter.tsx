import React from 'react';

interface CodeHighlighterProps {
  code: string;
}

const CodeHighlighter: React.FC<CodeHighlighterProps> = ({ code }) => {
  const highlight = (text: string) => {
    // Escape HTML to prevent XSS (minimal)
    let highlighted = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Highlighting rules (order matters)
    const rules = [
      // Comments
      { regex: /(\/\/.*$)/gm, color: 'text-slate-500 italic' },
      // Strings (double quotes)
      { regex: /("(?:[^"\\]|\\.)*")/g, color: 'text-emerald-400' },
      // Strings (single quotes)
      { regex: /('(?:[^'\\]|\\.)*')/g, color: 'text-emerald-400' },
      // Strings (template literals)
      { regex: /(`(?:[^`\\]|\\.)*`)/g, color: 'text-emerald-400' },
      // Keywords
      { regex: /\b(const|let|var|if|else|for|while|return|function|async|await|import|from|export|default|class|extends|new|try|catch|finally|throw)\b/g, color: 'text-violet-400 font-semibold' },
      // Numbers
      { regex: /\b(\d+)\b/g, color: 'text-amber-400' },
      // Function names (calling)
      { regex: /\b([a-zA-Z_]\w*)(?=\s*\()/g, color: 'text-blue-400' },
      // Object properties/keys (before colon in objects)
      { regex: /\b([a-zA-Z_]\w*)(?=\s*:)/g, color: 'text-sky-300' },
    ];

    // Simple implementation: we don't want to double-wrap, so we find and replace with placeholders
    // For a truly robust highlighter one would use a proper parser, but this regex-to-span
    // works well for these snippets.
    
    // We'll use a more surgical approach to avoid nested matches
    let parts: { text: string; color?: string }[] = [{ text: highlighted }];

    rules.forEach(rule => {
      let newParts: { text: string; color?: string }[] = [];
      parts.forEach(part => {
        if (part.color) {
          newParts.push(part);
          return;
        }

        let lastIndex = 0;
        let match;
        const regex = new RegExp(rule.regex);
        
        while ((match = regex.exec(part.text)) !== null) {
          // Add text before match
          if (match.index > lastIndex) {
            newParts.push({ text: part.text.substring(lastIndex, match.index) });
          }
          // Add matched text with color
          newParts.push({ text: match[0], color: rule.color });
          lastIndex = regex.lastIndex;
          if (!regex.global) break;
        }
        
        // Add remaining text
        if (lastIndex < part.text.length) {
          newParts.push({ text: part.text.substring(lastIndex) });
        }
      });
      parts = newParts;
    });

    return parts.map((part, i) => (
      <span key={i} className={part.color || ''}>
        {part.text}
      </span>
    ));
  };

  return (
    <pre className="text-sm font-mono leading-relaxed overflow-x-auto">
      <code className="text-slate-300">
        {highlight(code)}
      </code>
    </pre>
  );
};

export default CodeHighlighter;