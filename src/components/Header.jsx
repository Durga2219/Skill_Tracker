function Header() {
  return (
    <header className="border-b border-slate-200 bg-pink-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Skill<span className="text-indigo-600">Track</span>
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Track your learning journey
          </p>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-600">
            <span className="text-green-500">D</span>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Full Stack Developer
            </p>

            <p className="text-xs text-slate-500">
              Learning Mode
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;