import { FormEvent, useState } from 'react';
import { FOOTER_LINKS } from '../data/catalog';
import { ZVapeLogo } from './ZVapeLogo';

function SocialCircles() {
  const icons = [
    {
      label: 'Facebook',
      svg: (
        <path
          d="M14 8.5h2V5.5h-2c-2.2 0-3.5 1.3-3.5 3.5v1.5H8.5v3h2V20h3v-6.5h2.2l.5-3H13.5V9.2c0-.5.2-.7.5-.7z"
          fill="currentColor"
        />
      ),
    },
    {
      label: 'Instagram',
      svg: (
        <>
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16.2" cy="7.8" r="1" fill="currentColor" />
        </>
      ),
    },
    {
      label: 'Twitter',
      svg: (
        <path
          d="M19.5 7.4c-.6.3-1.2.4-1.8.5.7-.4 1.2-1 1.4-1.7-.6.4-1.3.6-2 .8a3.1 3.1 0 00-5.3 2.8A8.8 8.8 0 015.4 6.5a3.1 3.1 0 001 4.1c-.5 0-1-.2-1.4-.4v.1a3.1 3.1 0 002.5 3c-.5.1-.9.1-1.4 0a3.1 3.1 0 002.9 2.2A6.2 6.2 0 014.5 17a8.8 8.8 0 004.8 1.4c5.7 0 8.9-4.7 8.9-8.8v-.4c.6-.5 1-1.1 1.3-1.8z"
          fill="currentColor"
        />
      ),
    },
    {
      label: 'LinkedIn',
      svg: (
        <path
          d="M7.5 9.5H5V19h2.5V9.5zM6.25 5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM19 19h-2.5v-4.9c0-1.2-.4-2-1.5-2-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.8V19h-2.5s0-8.6 0-9.5h2.5v1.3c.3-.5 1-1.3 2.4-1.3 1.8 0 3.3 1.2 3.3 3.7V19z"
          fill="currentColor"
        />
      ),
    },
  ];

  return (
    <div className="mt-4 flex items-center gap-2.5">
      {icons.map((item) => (
        <a
          key={item.label}
          href={`#${item.label.toLowerCase()}`}
          onClick={(e) => e.preventDefault()}
          aria-label={item.label}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black transition-transform hover:-translate-y-0.5 hover:bg-[#00B8D4] hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            {item.svg}
          </svg>
        </a>
      ))}
    </div>
  );
}

interface FooterProps {
  onGoHome: () => void;
}

export function Footer({ onGoHome }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mt-14 bg-black text-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.15fr_0.95fr_1.2fr] lg:py-14">
        {/* Column 1: Brand Logo & Contact */}
        <div>
          <button
            type="button"
            onClick={onGoHome}
            className="cursor-pointer focus:outline-none"
            aria-label="Return to ZVape Home"
          >
            <ZVapeLogo variant="light" className="h-11 w-auto" />
          </button>
          <a
            href="mailto:info@flawlessvapeshop.com"
            className="mt-3 block text-[12px] text-[#00B8D4] transition-colors hover:underline"
          >
            info@flawlessvapeshop.com
          </a>
          <SocialCircles />
          <button
            type="button"
            onClick={onGoHome}
            className="mt-5 cursor-pointer rounded-[2px] border border-white/25 px-4 py-1.5 text-[12px] font-medium text-white transition-colors hover:border-[#00B8D4] hover:bg-[#00B8D4]"
          >
            Back to Home
          </button>
        </div>

        {/* Column 2: Our Goal */}
        <div>
          <h3 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#00B8D4]">
            OUR GOAL
          </h3>
          <p className="mt-4 text-[12.5px] leading-[1.7] text-[#E5E7EB]">
            At ZVape Shop our goal is to provide the best online shopping experience for vaping
            products, accessories, ejuice, eliquid, and hardware to our customers.
          </p>
          <p className="mt-4 text-[12.5px] leading-[1.7] text-[#E5E7EB]">
            We aim to deliver only the highest quality products at the most affordable price
            possible for our customers.
          </p>
        </div>

        {/* Column 3: More Links */}
        <div>
          <h3 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#00B8D4]">
            MORE LINKS
          </h3>
          <ul className="mt-4 space-y-2 text-[12.5px] text-[#D1D5DB]">
            {FOOTER_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  onClick={(e) => e.preventDefault()}
                  className="transition-colors hover:text-[#00B8D4]"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter Subscribe */}
        <div>
          <h3 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#00B8D4]">
            SUBSCRIBE FOR EXCLUSIVE DEALS!
          </h3>
          <p className="mt-4 text-[12.5px] leading-[1.65] text-[#D1D5DB]">
            Enter your email to receive our exclusive deals and discount codes as they become
            available!
          </p>
          <form onSubmit={handleSubscribe} className="mt-4 space-y-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="Your email"
              className="w-full rounded-[2px] bg-white px-3.5 py-2.5 text-[13px] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#00B8D4]"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-[2px] bg-[#00B8D4] px-6 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#009FB8]"
            >
              Subscribe
            </button>
            {subscribed && (
              <p className="text-[12px] text-[#4ADE80]">
                Thank you for subscribing to exclusive ZVape deals.
              </p>
            )}
          </form>
        </div>
      </div>
    </footer>
  );
}
