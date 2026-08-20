import { useState } from 'react';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username && !password) {
      setErr('Please enter username and password.');
      return;
    }
    if (!username) {
      setErr('Please enter your username.');
      return;
    }
    if (!password) {
      setErr('Please enter your password.');
      return;
    }

    if (username === 'admin' && password === '12345') {
      setErr('');
      setUser(username);
      setIsLoggedIn(true);
    } else {
      setErr('Invalid username or password.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setErr('');
    setUser('');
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
              Activity 01
            </span>
            <h2 className="text-2xl font-black text-slate-800 mt-2">Login Authentication</h2>
          </div>
          <p className="hidden sm:block text-xs text-slate-500 max-w-xs text-right">
            Validate credentials and demonstrate conditional dashboard rendering.
          </p>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form / Authenticated State */}
          <div className="lg:col-span-7 bg-white border border-[#ffb3c6]/60 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 mb-4 pb-2 border-b border-[#ffb3c6]/30">
              {isLoggedIn ? 'User Session' : 'Account Access'}
            </h3>

            {isLoggedIn ? (
              <div className="space-y-4 py-2">
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-4 text-center">
                  <p className="text-xs font-bold uppercase tracking-wider">Login Successful!</p>
                  <p className="text-sm font-extrabold mt-1">Welcome back, {user}</p>
                </div>

                <button 
                  type="button" 
                  onClick={handleLogout} 
                  className="w-full bg-slate-100 border border-slate-200 text-slate-700 py-3 rounded-xl text-xs font-bold hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Username
                    </label>
                    <input 
                      type="text" 
                      value={username} 
                      onChange={(e) => setUsername(e.target.value)} 
                      placeholder="Enter username"
                      className="w-full bg-slate-50 border border-[#ffb3c6]/50 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:border-[#ff8fab] transition" 
                    />
                  </div>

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
                  </div>
                </div>

                {err && (
                  <p className="text-xs font-semibold text-rose-500 bg-rose-50 border border-rose-200 rounded-lg p-2.5">
                    {err}
                  </p>
                )}
                
                <div className="pt-2">
                  <button 
                    type="submit" 
                    className="w-full text-white py-3 rounded-xl text-xs font-bold shadow-sm transition hover:opacity-90 active:scale-[0.98]"
                    style={{ backgroundColor: '#ff8fab' }}
                  >
                    Login
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Reference Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white border border-[#ffb3c6]/60 rounded-2xl p-5 shadow-sm">
              <h4 className="text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">
                Sample Credentials
              </h4>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>Username</span>
                  <span className="font-mono font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded">admin</span>
                </div>
                <div className="py-2 flex justify-between items-center text-slate-600">
                  <span>Password</span>
                  <span className="font-mono font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded">12345</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;