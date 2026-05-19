import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLesson } from './contexts/LessonContext';
import { lessons, testSummaries } from './data/de';
import ExplanationPageComp from './components/ExplanationPage';
import DeclensionTable from './components/DeclensionTable';

const LessonView: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const {
    currentLesson,
    setCurrentLesson,
    currentExplanationIdx,
    resetLesson,
  } = useLesson();

  React.useEffect(() => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) {
      setCurrentLesson(lesson);
    } else {
      navigate('/');
    }
    return () => resetLesson();
  }, [lessonId, navigate, resetLesson, setCurrentLesson]);

  if (!currentLesson) return <div>Loading...</div>;

  const showTestSelection = currentExplanationIdx >= currentLesson.explanationPages.length;

  if (showTestSelection) {
    const lessonTests = testSummaries.filter(t => t.lessonId === currentLesson.id);
    return (
      <div className="lesson-view">
        {currentLesson.id === 'german-cases' && <DeclensionTable />}
        <h2>Choose a test for "{currentLesson.title}"</h2>
        <div className="lesson-list">
          {lessonTests.map(test => (
            <div key={test.id} className="lesson-card">
              <h3>{test.title}</h3>
              <p>{test.description}</p>
              <Link to={`/test/${test.id}`}>Take Test</Link>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const isLast = currentExplanationIdx === currentLesson.explanationPages.length - 1;

  return (
    <div className="lesson-view">
      <ExplanationPageComp
        page={currentLesson.explanationPages[currentExplanationIdx]}
        isLast={isLast}
      />
      {currentLesson.id === 'german-cases' && <DeclensionTable />}
    </div>
  );
};

export default LessonView;