
const Navbar  = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-5 my-5-bg-[#111827] bg-[#111827]">
        <h1 className="text-2xl font-bold text-cyan-400">
          UrbanHeat AI
        </h1>

        <ul className="flex gap-8 text-gray-300">
            <li className="hover:text-cyan-400 cursor-pointer">Home</li>
            <li className="hover:text-cyan-400 cursor-pointer">Dashboard</li>
            <li className="hover:text-cyan-400 cursor-pointer">About</li>
            <li className="hover:text-cyan-400 cursor-pointer">Contact</li>
        </ul>

    </nav>
  )
}

export default Navbar
