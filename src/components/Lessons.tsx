import React from 'react';
import { useProfile } from '../contexts/ProfileContext';
import LessonCard from './LessonCard';
import { lessons } from '../data/de';

const Lessons: React.FC = () => {
  const { profile } = useProfile();
  
  if (!profile) {
    return (
      <div className="dashboard">
        <p>Please log in to view lessons.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>German Cases</h1>
      <div className="lesson-list">
        {lessons.map(lesson => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
};

export default Lessons;