
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // Simple replacement for basic markdown patterns often returned by Gemini
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Bold
      let formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      
      // Handle list items
      if (formattedLine.trim().startsWith('* ') || formattedLine.trim().startsWith('- ')) {
        return (
          <li key={i} className="ml-4 list-disc mb-1" dangerouslySetInnerHTML={{ __html: formattedLine.replace(/^[*|-]\s/, '') }} />
        );
      }
      
      // Check if it looks like a header (starts with #)
      if (formattedLine.startsWith('###')) {
        return <h3 key={i} className="text-lg font-bold mt-4 mb-2 text-blue-800" dangerouslySetInnerHTML={{ __html: formattedLine.replace(/^###\s*/, '') }} />;
      }
      if (formattedLine.startsWith('##')) {
        return <h2 key={i} className="text-xl font-bold mt-6 mb-3 text-blue-900 border-b pb-1" dangerouslySetInnerHTML={{ __html: formattedLine.replace(/^##\s*/, '') }} />;
      }

      return <p key={i} className="mb-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: formattedLine }} />;
    });
  };

  return <div className="prose prose-blue max-w-none text-gray-700">{formatText(content)}</div>;
};

export default MarkdownRenderer;
