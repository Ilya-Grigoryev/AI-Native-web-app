export function Header() {
  const navItems = ["Home", "Grid", "About"];

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold tracking-wide text-white">
          LOGO
        </div>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-6 text-sm text-slate-600">
            {navItems.map((item) => (
              <li key={item}>
                <a className="transition-colors hover:text-slate-900" href="#">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
