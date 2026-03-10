export function Footer() {
  const navItems = ["Home", "Grid", "About"];

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h2 className="inline-block rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold tracking-wide text-white">
            LOGO
          </h2>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-800">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm text-slate-600">
            {navItems.map((item) => (
              <li key={item}>
                <a className="transition-colors hover:text-slate-900" href="#">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-800">
            Contact
          </h3>
          <address className="space-y-2 text-sm not-italic text-slate-600">
            <p>Example Company GmbH</p>
            <p>hello@example.com</p>
            <p>+49 123 456 789</p>
          </address>
        </div>
      </div>
    </footer>
  );
}
