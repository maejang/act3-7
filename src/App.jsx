import { useState } from 'react';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import GradeEvaluation from './pages/GradeEvaluation';
import PasswordChecker from './pages/PasswordChecker';
import ElectricityBill from './pages/ElectricityBill';
import AttendanceChecker from './pages/AttendanceChecker';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const acts = [
    {
      id: 'act1',
      num: '01',
      title: 'Login Authentication',
      description: 'Test credentials and manage active session state.',
    },
    {
      id: 'act2',
      num: '02',
      title: 'Student Grade Evaluation',
      description: 'Compute total scores and check passing status instantly.',
    },
    {
      id: 'act3',
      num: '03',
      title: 'Password Strength Checker',
      description: 'Analyze security rules and monitor strength live.',
    },
    {
      id: 'act4',
      num: '04',
      title: 'Electricity Bill Calculator',
      description: 'Estimate utility costs based on tiered usage rates.',
    },
    {
      id: 'act5',
      num: '05',
      title: 'Employee Attendance Checker',
      description: 'Track daily check-in times and flag punctuality status.',
    },
  ];

  const renderContent = () => {
    if (activeTab === 'home') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-28">
            <span 
              className="inline-flex items-center gap-2 text-slate-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 border border-[#ff8fab]/40 shadow-sm"
              style={{ backgroundColor: '#ffb3c6' }}
            >
              <span className="w-2 h-2 rounded-full bg-[#ff8fab] animate-pulse"></span>
              Maeden Navarro &bull; INF232
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-slate-800 leading-tight">
              React Activity <span style={{ color: '#ff8fab' }}>Portal</span>
            </h1>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              A collection of web utility modules showcasing state management, validation logic, and real-time calculations.
            </p>
          </div>
          
          {/* Right Column: Activity Cards (1 to 5) */}
          <div className="lg:col-span-7 flex flex-col gap-5 w-full">
            {acts.map((activity) => (
              <div 
                key={activity.id}
                className="bg-white border border-[#ffb3c6]/60 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm hover:shadow-md hover:border-[#ff8fab] transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <span 
                    className="w-10 h-10 shrink-0 rounded-xl text-slate-800 font-bold flex items-center justify-center text-sm border border-[#ff8fab]/30 group-hover:text-white transition-colors duration-300"
                    style={{ backgroundColor: '#ffb3c6' }}
                  >
                    {activity.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-800 mb-1 group-hover:text-[#ff8fab] transition-colors">
                      {activity.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-md">
                      {activity.description}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => setActiveTab(activity.id)} 
                  className="w-full sm:w-auto shrink-0 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2 hover:opacity-90"
                  style={{ backgroundColor: '#ff8fab' }}
                >
                  Open Activity
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      );
    }
    
    if (activeTab === 'act1') return <Login />;
    if (activeTab === 'act2') return <GradeEvaluation />;
    if (activeTab === 'act3') return <PasswordChecker />;
    if (activeTab === 'act4') return <ElectricityBill />;
    if (activeTab === 'act5') return <AttendanceChecker />;
    
    return null;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Quicksand:wght@500;600;700&display=swap');

        * {
          font-family: 'Quicksand', sans-serif !important;
        }

        h1, h2, h3, button, span {
          font-family: 'Fredoka', 'Quicksand', sans-serif !important;
        }
      `}</style>

      <div 
        className="min-h-screen text-slate-800 flex flex-col justify-between"
        style={{ backgroundColor: '#ffb3c6' + '20' }} 
      >
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="px-6 md:px-12 py-12 max-w-7xl mx-auto w-full flex-grow">
          {renderContent()}
        </main>

        <footer className="bg-white text-slate-400 px-6 py-6 border-t border-[#ffb3c6]/40 text-center text-xs tracking-wide">
          Maeden Navarro &bull; INF232 &bull; React Activity Portal
        </footer>
      </div>
    </>
  );
}

export default App;