function Navbar({ activeTab, setActiveTab }) {
  const linkClass = (name) =>
    activeTab === name
      ? 'text-[#ff8fab] font-bold underline underline-offset-4 decoration-2 transition'
      : 'text-slate-600 hover:text-[#ff8fab] transition cursor-pointer';

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'act1', label: 'Activity 1' },
    { id: 'act2', label: 'Activity 2' },
    { id: 'act3', label: 'Activity 3' },
    { id: 'act4', label: 'Activity 4' },
    { id: 'act5', label: 'Activity 5' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Quicksand:wght@500;600;700&display=swap');

        * {
          font-family: 'Quicksand', sans-serif !important;
        }

        button, div {
          font-family: 'Fredoka', 'Quicksand', sans-serif !important;
        }
      `}</style>

      <nav className="flex justify-between items-center px-6 md:px-12 py-4 sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#ffb3c6]/40 shadow-sm">
        <div 
          onClick={() => setActiveTab('home')}
          className="text-lg font-black tracking-tight text-slate-800 cursor-pointer"
        >
          React Activity <span style={{ color: '#ff8fab' }}>Portal</span>
        </div>
        
        <ul className="flex gap-4 md:gap-6 text-xs md:text-sm font-semibold">
          {links.map((item) => (
            <li key={item.id}>
              <button onClick={() => setActiveTab(item.id)} className={linkClass(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default Navbar;