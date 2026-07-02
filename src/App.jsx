import React from 'react';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <div className="min-h-screen bg-vamBackground text-white font-sans selection:bg-vamPrimary selection:text-white">
      <AppRoutes />
    </div>
  );
}

export default App;
