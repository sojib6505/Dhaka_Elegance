import { useState } from "react";

const NAV = ["Home", "Services", "Projects", "Shop", "About", "Journal", "Contact"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="bg-ink text-parchment">
      <div className="container-edge pt-20 md:pt-28 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-parchment/15">
          <div className="md:col-span-5">
            <h3 className="font-display text-3xl mb-4">Dhaka Elegance</h3>
            <p className="text-parchment/60 text-sm leading-relaxed max-w-sm">
              Complete interior solutions — from consultation and design to custom
              furniture and execution. Based in Dhaka, working across Bangladesh.
            </p>
            <div className="flex gap-5 mt-8 text-sm text-parchment/70">
              <a href="#" className="hover:text-brass transition-colors">Facebook</a>
              <a href="#" className="hover:text-brass transition-colors">Instagram</a>
              <a href="#" className="hover:text-brass transition-colors">Pinterest</a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-parchment/50 mb-5">Navigate</p>
            <ul className="space-y-2.5 text-sm text-parchment/75">
              {NAV.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="hover:text-parchment transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow text-parchment/50 mb-5">Contact</p>
            <ul className="space-y-2.5 text-sm text-parchment/75 mb-8">
              <li>+880 1711-000000</li>
              <li>hello@dhakaelegance.com</li>
              <li>Gulshan Avenue, Dhaka, Bangladesh</li>
            </ul>

            <p className="eyebrow text-parchment/50 mb-3">Get inspiration for your next space</p>
            {submitted ? (
              <p className="text-sm text-brass">You're on the list — thank you.</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex border-b border-parchment/30 pb-2 max-w-xs">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="bg-transparent flex-1 text-sm placeholder:text-parchment/40 outline-none"
                />
                <button type="submit" aria-label="Subscribe" className="text-sm text-parchment/70 hover:text-brass transition-colors">
                  →
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-parchment/40">
          <p>© {new Date().getFullYear()} Dhaka Elegance. All rights reserved.</p>
          <p>Designed as a complete interior experience.</p>
        </div>
      </div>
    </footer>
  );
}
