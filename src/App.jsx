import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ElectionHub from './pages/ElectionHub';
import ElectionProcess from './pages/ElectionProcess';
import ElectionTimeline from './pages/ElectionTimeline';
import ElectionFAQ from './pages/ElectionFAQ';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<ElectionHub />} />
        <Route path="process" element={<ElectionProcess />} />
        <Route path="timeline" element={<ElectionTimeline />} />
        <Route path="faq" element={<ElectionFAQ />} />
      </Route>
    </Routes>
  );
}

export default App;
