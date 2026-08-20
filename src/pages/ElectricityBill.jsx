import { useState } from 'react';

function ElectricityBill() {
  const [name, setName] = useState('');
  const [kwh, setKwh] = useState('');
  const [err, setErr] = useState('');
  const [res, setRes] = useState(null);

  const handleCalculate = (e) => {
    e.preventDefault();

    if (!name && !kwh) {
      setErr('Please enter customer name and consumption.');
      setRes(null);
      return;
    }
    if (!name) {
      setErr('Please enter customer name.');
      setRes(null);
      return;
    }
    if (!kwh) {
      setErr('Please enter consumption in kWh.');
      setRes(null);
      return;
    }

    setErr('');
    const kwhNum = parseFloat(kwh);
    const t1 = 10, t2 = 12, t3 = 15, t4 = 18;
    let bill = 0;
    let rate = '';

    if (kwhNum <= 100) {
      bill = kwhNum * t1;
      rate = '₱10 / kWh (Tier 1)';
    } else if (kwhNum <= 200) {
      bill = (100 * t1) + ((kwhNum - 100) * t2);
      rate = '₱12 / kWh (Tier 2)';
    } else if (kwhNum <= 300) {
      bill = (100 * t1) + (100 * t2) + ((kwhNum - 200) * t3);
      rate = '₱15 / kWh (Tier 3)';
    } else {
      bill = (100 * t1) + (100 * t2) + (100 * t3) + ((kwhNum - 300) * t4);
      rate = '₱18 / kWh (Tier 4)';
    }

    const isHigh = bill >= 5000;
    const status = isHigh ? 'High Electricity Usage' : 'Normal Electricity Usage';
    const color = isHigh 
      ? 'text-rose-600 bg-rose-50 border-rose-200' 
      : 'text-emerald-600 bg-emerald-50 border-emerald-200';

    setRes({
      name,
      kwh: kwhNum,
      rate,
      bill: bill.toFixed(2),
      status,
      color,
    });
  };

  const handleClear = () => {
    setName('');
    setKwh('');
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
              Activity 04
            </span>
            <h2 className="text-2xl font-black text-slate-800 mt-2">Electricity Bill</h2>
          </div>
          <p className="hidden sm:block text-xs text-slate-500 max-w-xs text-right">
            Calculate utility costs based on tiered consumption rates.
          </p>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form Section */}
          <div className="lg:col-span-7 bg-white border border-[#ffb3c6]/60 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 mb-4 pb-2 border-b border-[#ffb3c6]/30">
              Bill Calculator
            </h3>

            <form onSubmit={handleCalculate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Customer Name
                  </label>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="Enter customer name"
                    className="w-full bg-slate-50 border border-[#ffb3c6]/50 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:border-[#ff8fab] transition" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Consumption (kWh)
                  </label>
                  <input 
                    type="number" 
                    value={kwh} 
                    onChange={(e) => setKwh(e.target.value)} 
                    placeholder="e.g. 250"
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
                  Calculate Bill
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

          {/* Right Column: Rate Guide & Result Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Rate Schedule Reference */}
            <div className="bg-white border border-[#ffb3c6]/60 rounded-2xl p-5 shadow-sm">
              <h4 className="text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">
                Electricity Rate Guide
              </h4>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>0 &mdash; 100 kWh</span>
                  <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">₱10 / kWh</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>101 &mdash; 200 kWh</span>
                  <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">₱12 / kWh</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>201 &mdash; 300 kWh</span>
                  <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">₱15 / kWh</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>301+ kWh</span>
                  <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">₱18 / kWh</span>
                </div>
              </div>
            </div>

            {/* Result Card (Renders only when computed) */}
            {res && (
              <div className={`border rounded-2xl p-5 shadow-sm transition-all ${res.color}`}>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                    Billing Summary
                  </span>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-current">
                    {res.status}
                  </span>
                </div>
                
                <p className="text-base font-black text-slate-800">{res.name}</p>
                
                <div className="mt-2 text-xs space-y-1 text-slate-600">
                  <p>Consumption: <strong className="text-slate-800">{res.kwh} kWh</strong></p>
                  <p>Top Tier Rate: <strong className="text-slate-800">{res.rate}</strong></p>
                </div>

                <div className="mt-4 border-t border-current/20 pt-3 flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-slate-600">Total Amount Due:</span>
                  <span className="text-2xl font-black text-slate-900">₱{res.bill}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ElectricityBill;