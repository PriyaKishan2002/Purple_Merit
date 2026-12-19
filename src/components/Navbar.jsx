
export default function Navbar({ onOpenAuth }) {
  const navItems = ['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4']

  return (
    <nav className="w-full h-[65px] bg-[#F5F5F5] px-6 flex items-center justify-between">

      {/* Logo */}
      <div className="w-[110px] h-[24px] bg-[#BFBFBF]" />

      {/* Navigation links */}
   <div className="flex items-center gap-8 bg-white px-2  -ml-16">
            {navItems.map((item) => (
          <a
            key={item}
            href="#"
            className="text-[#737373] text-sm font-normal whitespace-nowrap"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button className="text-black text-sm font-normal" onClick={onOpenAuth}>
          Sign In
        </button>

        <button className="bg-[#1E1E1E] text-white text-sm px-5 py-2 rounded" onClick={onOpenAuth}>
          Join as a Creator
        </button>
      </div>

    </nav>
  )
}

