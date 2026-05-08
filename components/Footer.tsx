export default function Footer() {
  return (
    <footer className="bg-espresso-900 text-cream/80 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-6">
            <a href="#top" className="font-serif text-cream text-3xl tracking-tight">
              KyFi <span className="italic">Creative</span>
            </a>
            <p className="mt-4 max-w-md text-cream/55 leading-relaxed">
              Photo & video production for hospitality, tourism, and luxury
              brands. Made by a team of two.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-cream/40">
              Connect
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cream hover:text-terracotta-light transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://vimeo.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cream hover:text-terracotta-light transition-colors"
                >
                  Vimeo
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-cream/40">
              Inquiries
            </p>
            <a
              href="mailto:hello@kyficreative.com"
              className="mt-5 block font-serif text-cream text-xl hover:italic transition-all"
            >
              hello@kyficreative.com
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-cream/40">
            © 2025 KyFi Creative. All rights reserved.
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-cream/40">
            Crafted with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
