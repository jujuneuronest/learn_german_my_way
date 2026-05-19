import React from 'react';
import { Link } from 'react-router-dom';
import type { Lesson } from '../types';

interface Props {
  lesson: Lesson;
}

const LessonCard: React.FC<Props> = ({ lesson }) => {
  return (
    <div className="lesson-card">
      <h2>{lesson.title}</h2>
      <p>{lesson.description}</p>
      <Link to={`/lesson/${lesson.id}`}>Start Lesson</Link>
    </div>
  );
};

export default LessonCard;