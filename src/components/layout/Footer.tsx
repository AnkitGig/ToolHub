import { categories } from "@/categories";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="/" className="text-xl font-extrabold text-white tracking-tight">
              Tools<span className="text-blue-400">Hub</span>
            </a>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Fast, free, and privacy-first online tools that run directly in your browser.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Popular Categories
            </h3>
            <ul className="space-y-2 text-sm">
              {Object.entries(categories)
                .slice(0, 4)
                .map(([slug, [name]]) => (
                  <li key={slug}>
                    <a href={`/${slug}`} className="hover:text-white transition-colors">
                      {name}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              More Tools
            </h3>
            <ul className="space-y-2 text-sm">
              {Object.entries(categories)
                .slice(4)
                .map(([slug, [name]]) => (
                  <li key={slug}>
                    <a href={`/${slug}`} className="hover:text-white transition-colors">
                      {name}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-white transition-colors">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ToolsHub. All rights reserved.</p>
          <p>100% browser-based processing — your files never leave your device.</p>
        </div>
      </div>
    </footer>
  );
}
