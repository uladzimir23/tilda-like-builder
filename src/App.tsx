import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useSafeHeight } from './hooks/useSafeHeight';
import Layout from './components/layout/Layout/Layout';
import Home from './pages/Home/Home';
import Examples from './pages/Examples/Examples';
import './styles/globals.scss';


const App: React.FC = () => {
  useSafeHeight();

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/examples" element={<Examples />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;