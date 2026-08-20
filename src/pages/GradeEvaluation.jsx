import { useState } from 'react';

function GradeEvaluation() {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const [err, setErr] = useState('');
  const [res, setRes] = useState(null);

  const handleEvaluate = (e) => {
    e.preventDefault();

    if (!name && !score) {
      setErr('Please enter student name and score.');
      setRes(null);
      return;
    }
    if (!name) {
      setErr('Please enter student name.');
      setRes(null);
      return;
    }
    if (!score) {
      setErr('Please enter a score.');
      setRes(null);
      return;
    }

    setErr('');
    const numScore = parseFloat(score);

    let remark = 'Passed';
    let color = 'text-emerald-600 bg-emerald-50 border-emerald-200';

    if (numScore < 0 || numScore > 100) {
      remark = 'Invalid score';
      color = 'text-rose-600 bg-rose-50 border-rose-200';
    } else if (numScore >= 90) {
      remark = 'Excellent';
      color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
    } else if (numScore >= 85) {
      remark = 'Very Good';
      color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
    } else if (numScore >= 80) {
      remark = 'Good';
      color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
    } else if (numScore >= 75) {
      remark = 'Passed';
      color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
    } else {
      remark = 'Failed';
      color = 'text-rose-600 bg-rose-50 border-rose-200';
    }

    setRes({
      name,
      score: numScore,
      remark,
      color,
    });
  };

  const handleClear = () => {
    setName('');
    setScore('');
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
              Activity 02
            </span>
            <h2 className="text-2xl font-black text-slate-800 mt-2">Grade Evaluator</h2>
          </div>
          <p className="hidden sm:block text-xs text-slate-500 max-w-xs text-right">
            Compute performance remarks based on numeric test scores.
          </p>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form Section */}
          <div className="lg:col-span-7 bg-white border border-[#ffb3c6]/60 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 mb-4 pb-2 border-b border-[#ffb3c6]/30">
              Evaluate Student
            </h3>

            <form onSubmit={handleEvaluate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Student Name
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
                    Score (0 &ndash; 100)
                  </label>
                  <input 
                    type="number" 
                    value={score} 
                    onChange={(e) => setScore(e.target.value)} 
                    placeholder="e.g. 88"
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
                  Evaluate Grade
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

          {/* Right Column: Guide & Result */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Reference Grading Schedule */}
            <div className="bg-white border border-[#ffb3c6]/60 rounded-2xl p-5 shadow-sm">
              <h4 className="text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">
                Grading Guide
              </h4>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>90 &mdash; 100</span>
                  <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Excellent</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>85 &mdash; 89</span>
                  <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Very Good</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>80 &mdash; 84</span>
                  <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Good</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>75 &mdash; 79</span>
                  <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Passed</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>Below 75</span>
                  <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">Failed</span>
                </div>
              </div>
            </div>

            {/* Result Card (Renders only when evaluated) */}
            {res && (
              <div className={`border rounded-2xl p-5 shadow-sm transition-all ${res.color}`}>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                    Evaluation Remark
                  </span>
                  <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-current">
                    {res.remark}
                  </span>
                </div>
                
                <p className="text-base font-black text-slate-800">{res.name}</p>
                
                <div className="mt-3 border-t border-current/20 pt-2 flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-slate-600">Final Score:</span>
                  <span className="text-2xl font-black text-slate-900">{res.score}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default GradeEvaluation;