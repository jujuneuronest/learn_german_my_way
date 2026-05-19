import React from 'react';
import { useLesson } from '../contexts/LessonContext';

interface MistakeDetail {
  id: string;
  prompt: string;
  yourAnswer: string;
  correctAnswer: string;
}

interface Props {
  score: number;
  mistakes: string[];
  mistakeDetails: MistakeDetail[];
  onRetakeFull: () => void;
  onRetakeMistakes: () => void;
}

const ResultsScreen: React.FC<Props> = ({ score, mistakes, mistakeDetails, onRetakeFull, onRetakeMistakes }) => {
  const { currentLesson } = useLesson();

  return (
    <div className="results">
      <h1>Test Complete: {currentLesson?.title}</h1>
      <p>Score: {score.toFixed(0)}%</p>

      {mistakes.length > 0 ? (
        <>
          <p>You made {mistakes.length} mistake(s).</p>
          <div className="mistakes-list">
            <h3>Review your mistakes:</h3>
            {mistakeDetails.map(detail => (
              <div key={detail.id} className="mistake-item">
                <p className="prompt">{detail.prompt.split('\n').map((line, i) => (
                  <React.Fragment key={i}>{line}<br/></React.Fragment>
                ))}</p>
                <p>Your answer: <strong>{detail.yourAnswer}</strong></p>
                <p>Correct answer: <strong>{detail.correctAnswer}</strong></p>
              </div>
            ))}
          </div>
          <button onClick={onRetakeMistakes}>Retake only mistakes</button>
        </>
      ) : (
        <p>Perfect score! 🎉</p>
      )}
      <button onClick={onRetakeFull}>Retake full test</button>
    </div>
  );
};

export default ResultsScreen;