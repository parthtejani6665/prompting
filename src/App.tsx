// App.tsx
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="flex flex-col h-screen font-sans text-gray-900 bg-[var(--color-bg-main)]">
      {/* Header stays at the top */}
      <Header />

      {/* This container holds Sidebar and Main side-by-side */}
      <div className="flex flex-1 overflow-hidden"> 
        <Sidebar />
        
        {/* Main content area: remove the ml-64 if your sidebar is not 'fixed' */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default App;