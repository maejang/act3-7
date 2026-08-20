import { useState } from 'react';

function PasswordChecker() {
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [res, setRes] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();

    if (!password) {
      setErr('Please enter a password.');
      setRes(null);
      return;
    }

    setErr('');
    const len = password.length;

    let strength = 'Weak';
    let color = 'text-rose-600 bg-rose-50 border-rose-200';

    if (len >= 10) {
      strength = 'Strong';
      color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
    } else if (len >= 6) {
      strength = 'Medium';
      color = 'text-amber-600 bg-amber-50 border-amber-200';
    }

    setRes({ length: len, strength, color });
  };

  const handleClear = () => {
    setPassword('');
    setErr('');
    setRes(null);
  };

  return (
    <div className="max-w-4xl mx-auto py-4">
      {/* Header Banner */}
      <div className="flex items-center justify-between bg-white border border-[#ffb3c6]/60 rounded-2xl p-6 mb-6 shadow-sm">
        <div>
          <span 
            className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md text-slate-700"
            style={{ backgroundColor: '#ffb3c6' }}
          >
            Activity 03
          </span>
          <h2 className="text-2xl font-black text-slate-800 mt-2">Password Strength Checker</h2>
        </div>
        <p className="hidden sm:block text-xs text-slate-500 max-w-xs text-right">
          Evaluate security levels based on total character length.
        </p>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Form Section */}
        <div className="lg:col-span-7 bg-white border border-[#ffb3c6]/60 rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-700 mb-4 pb-2 border-b border-[#ffb3c6]/30">
            Check Password
          </h3>

          <form onSubmit={handleCheck} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Password
              </label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Enter password"
                className="w-full bg-slate-50 border border-[#ffb3c6]/50 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:border-[#ff8fab] transition" 
              />
              <p className="mt-2 text-xs font-semibold text-slate-400">
                Character Count: <span className="text-slate-700">{password.length}</span>
              </p>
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
                Check Strength
              </button>
              <button 
                type="button" 
                onClick={handleClear} 
                className="px-5 bg-slate-100 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition"
              >
                Clear
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Reference Guide & Result */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Strength Schedule Reference */}
          <div className="bg-white border border-[#ffb3c6]/60 rounded-2xl p-5 shadow-sm">
            <h4 className="text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">
              Strength Criteria
            </h4>
            <div className="divide-y divide-slate-100 text-xs">
              <div className="py-2 flex justify-between items-center text-slate-600">
                <span>&lt; 6 Characters</span>
                <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">Weak</span>
              </div>
              <div className="py-2 flex justify-between items-center text-slate-600">
                <span>6 &mdash; 9 Characters</span>
                <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Medium</span>
              </div>
              <div className="py-2 flex justify-between items-center text-slate-600">
                <span>10+ Characters</span>
                <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Strong</span>
              </div>
            </div>
          </div>

          {/* Result Card (Renders only when checked) */}
          {res && (
            <div className={`border rounded-2xl p-5 shadow-sm transition-all ${res.color}`}>
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                  Password Status
                </span>
                <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-current">
                  {res.strength}
                </span>
              </div>
              
              <div className="mt-2 text-xs text-slate-600">
                Total Length: <strong className="text-slate-800">{res.length} characters</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PasswordChecker;