import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import TaskTable from './components/TaskTable';
import AuditLogs from './components/AuditLogs';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<TaskTable />} />
              <Route path="/tasks" element={<TaskTable />} />
              <Route path="/logs" element={<AuditLogs />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;