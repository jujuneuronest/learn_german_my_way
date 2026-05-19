import React from 'react';
import type { ExplanationPage as ExplPage } from '../types';
import { useLesson } from '../contexts/LessonContext';

interface Props {
  page: ExplPage;
  isLast: boolean;
}

/**
 * Simple Markdown → HTML converter (handles only **bold** and newlines)
 */
function renderMarkdown(text: string): string {
  // Escape any existing HTML to prevent XSS
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Bold: **text**
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Newlines to <br>
  html = html.replace(/\n/g, '<br>');

  return html;
}

const ExplanationPageComp: React.FC<Props> = ({ page, isLast }) => {
  const { goToNextExplanation } = useLesson();

  return (
    <div className="explanation-page">
      <h2>{page.title}</h2>
      <div
        className="explanation-content"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(page.content) }}
      />
      {page.example && page.example !== 'Chart' && (
        <blockquote>{page.example}</blockquote>
      )}
      <button onClick={goToNextExplanation}>
        {isLast ? 'Start Test' : 'Next'}
      </button>
    </div>
  );
};

export default ExplanationPageComp;