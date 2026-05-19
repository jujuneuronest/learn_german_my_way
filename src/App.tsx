import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LessonProvider } from './contexts/LessonContext';
import { ProfileProvider } from './contexts/ProfileContext';
import Layout from './components/Layout';
import Lessons from './components/Lessons';     // ← now imported
import LessonView from './LessonView';
import TestRunner from './components/TestRunner';
import TestsList from './components/TestsList';
import VocabularyList from './components/VocabularyList';
import Dashboard from './components/Dashboard';
import CustomTest from './components/CustomTest';
import Journey from './components/Journey';
import AdminDashboard from './components/AdminDashboard';

function App() {
  return (
    <ProfileProvider>
      <LessonProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Lessons />} />     {/* clean */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/lesson/:lessonId" element={<LessonView />} />
              <Route path="/test/:testId" element={<TestRunner />} />
              <Route path="/tests" element={<TestsList />} />
              <Route path="/vocabulary" element={<VocabularyList />} />
              <Route path="/custom" element={<CustomTest />} />
              <Route path="/journey" element={<Journey />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LessonProvider>
    </ProfileProvider>
  );
}

export default App;