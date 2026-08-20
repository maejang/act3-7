import { useState } from 'react';

function AttendanceChecker() {
  const [name, setName] = useState('');
  const [time, setTime] = useState('');
  const [err, setErr] = useState('');
  const [res, setRes] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();

    if (!name && !time) {
      setErr('Please enter employee name and time in.');
      setRes(null);
      return;
    }
    if (!name) {
      setErr('Please enter employee name.');
      setRes(null);
      return;
    }
    if (!time) {
      setErr('Please enter time in.');
      setRes(null);
      return;
    }

    setErr('');
    const numTime = parseFloat(time);

    let status = 'On Time';
    let msg = 'Good job!';
    let color = 'text-emerald-600 bg-emerald-50 border-emerald-200';

    if (numTime > 8) {
      status = 'Very Late';
      msg = 'Report to your supervisor.';
      color = 'text-rose-600 bg-rose-50 border-rose-200';
    } else if (numTime > 7) {
      status = 'Late';
      msg = 'Please be on time tomorrow.';
      color = 'text-amber-600 bg-amber-50 border-amber-200';
    }

    setRes({ name, time, status, msg, color });
  };

  const handleReset = () => {
    setName('');
    setTime('');
    setErr('');
    setRes(null);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Quicksand:wght@500;600;700&display=swap');

        * {
          font-family: 'Quicksand', sans-serif !important;
        }

        h2, h3, h4, button, input, span {
          font-family: 'Fredoka', 'Quicksand', sans-serif !important;
        }
      `}</style>

      <div className="max-w-4xl mx-auto py-4">
        {/* Header Banner */}
        <div className="flex items-center justify-between bg-white border border-[#ffb3c6]/60 rounded-2xl p-6 mb-6 shadow-sm">
          <div>
            <span 
              className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md text-slate-700"
              style={{ backgroundColor: '#ffb3c6' }}
            >
              Activity 05
            </span>
            <h2 className="text-2xl font-black text-slate-800 mt-2">Employee Attendance</h2>
          </div>
          <p className="hidden sm:block text-xs text-slate-500 max-w-xs text-right">
            Check employee check-in times against company schedule rules.
          </p>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form Section */}
          <div className="lg:col-span-7 bg-white border border-[#ffb3c6]/60 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 mb-4 pb-2 border-b border-[#ffb3c6]/30">
              Check Attendance
            </h3>

            <form onSubmit={handleCheck} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Employee Name
                  </label>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="Enter name"
                    className="w-full bg-slate-50 border border-[#ffb3c6]/50 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:border-[#ff8fab] transition" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Time In (Hours)
                  </label>
                  <input 
                    type="number" 
                    step="0.1" 
                    value={time} 
                    onChange={(e) => setTime(e.target.value)} 
                    placeholder="e.g. 8.5"
                    className="w-full bg-slate-50 border border-[#ffb3c6]/50 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:border-[#ff8fab] transition" 
                  />
                </div>
              </div>

              {err && (
                <p className="text-xs font-semibold text-rose-500 bg-rose-50 border border-rose-200 rounded-lg p-2.5">
                  {err}
                </p>
              )}
              
              <div className="flex gap-3 pt-2">
                <button 
                  type="submit" 
                  className="flex-1 text-white py-3 rounded-xl text-xs font-bold shadow-sm transition hover:opacity-90 active:scale-[0.98]"
                  style={{ backgroundColor: '#ff8fab' }}
                >
                  Submit Attendance
                </button>
                <button 
                  type="button" 
                  onClick={handleReset} 
                  className="px-5 bg-slate-100 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Guide & Result */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Reference Guide Table */}
            <div className="bg-white border border-[#ffb3c6]/60 rounded-2xl p-5 shadow-sm">
              <h4 className="text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">
                Punctuality Schedule
              </h4>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>&le; 7:00 AM (7.0)</span>
                  <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">On Time</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>7:01 &mdash; 8:00 AM (7.1 &ndash; 8.0)</span>
                  <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Late</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>&gt; 8:00 AM (8.1+)</span>
                  <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">Very Late</span>
                </div>
              </div>
            </div>

            {/* Result Card (Renders only when submitted) */}
            {res && (
              <div className={`border rounded-2xl p-5 shadow-sm transition-all ${res.color}`}>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                    Evaluation Result
                  </span>
                  <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-current">
                    {res.status}
                  </span>
                </div>
                <p className="text-base font-black text-slate-800">{res.name}</p>
                <p className="text-xs text-slate-600 mt-0.5">Checked in at: <strong>{res.time}</strong></p>
                <p className="mt-3 text-xs font-medium border-t border-current/20 pt-2">{res.msg}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default AttendanceChecker;