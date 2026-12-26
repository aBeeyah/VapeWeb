import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { ZVapeLogo } from '../components/ZVapeLogo';
import { MEDIA } from '../data/catalog';
import { AppRoute } from '../types';

interface AuthPageProps {
  mode: 'login' | 'signup';
  onNavigate: (route: AppRoute) => void;
  onSuccess: (email: string, name?: string) => void;
}

function AuthSocialRow() {
  const socials = [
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
      label: 'Twitter',
      svg: (
        <path
          d="M19.5 7.4c-.6.3-1.2.4-1.8.5.7-.4 1.2-1 1.4-1.7-.6.4-1.3.6-2 .8a3.1 3.1 0 00-5.3 2.8A8.8 8.8 0 015.4 6.5a3.1 3.1 0 001 4.1c-.5 0-1-.2-1.4-.4v.1a3.1 3.1 0 002.5 3c-.5.1-.9.1-1.4 0a3.1 3.1 0 002.9 2.2A6.2 6.2 0 014.5 17a8.8 8.8 0 004.8 1.4c5.7 0 8.9-4.7 8.9-8.8v-.4c.6-.5 1-1.1 1.3-1.8z"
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
            strokeWidth="1.9"
          />
          <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="16.2" cy="7.8" r="1" fill="currentColor" />
        </>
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
    <div className="mt-5 flex items-center justify-center gap-4">
      {socials.map((s) => (
        <button
          key={s.label}
          type="button"
          onClick={() => {}}
          aria-label={s.label}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#6B7280] transition-colors hover:text-[#00B8D4]"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            {s.svg}
          </svg>
        </button>
      ))}
    </div>
  );
}

export function AuthPage({ mode, onNavigate, onSuccess }: AuthPageProps) {
  const isLogin = mode === 'login';
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSuccess(email || 'lera@zvape.shop', isLogin ? undefined : fullName || 'Lera');
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#424242] p-4 sm:p-6 lg:p-10">
      <div className="flex w-full max-w-[1160px] flex-col overflow-hidden rounded-[18px] bg-black shadow-[0_28px_80px_rgba(0,0,0,0.45)] lg:min-h-[680px] lg:flex-row">
        {/* Left portrait photo panel */}
        <div className="relative h-[240px] w-full overflow-hidden bg-black sm:h-[300px] lg:h-auto lg:w-[52%]">
          <img
            src={MEDIA.authVapePortrait}
            alt="ZVape lifestyle portrait"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />
        </div>

        {/* Right overlapping white card panel */}
        <div className="relative z-10 flex w-full flex-col justify-center bg-white px-7 py-10 sm:px-12 lg:-ml-10 lg:w-[52%] lg:rounded-l-[40px] lg:px-16 lg:py-12">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="mb-6 flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 px-3.5 py-1.5 text-[12.5px] font-medium text-[#374151] transition-colors hover:border-[#00B8D4] hover:bg-[#E0F7FA] hover:text-[#009FB8] lg:mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="mx-auto w-full max-w-[390px]">
            {/* ZVAPE Logo linking back to storefront */}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="mx-auto mb-6 flex cursor-pointer justify-center focus:outline-none"
              aria-label="Return to ZVape Home"
            >
              <ZVapeLogo variant="dark" className="h-14 w-auto sm:h-16" />
            </button>

            <h1 className="text-center font-display text-[22px] font-bold tracking-[-0.01em] text-[#111827] sm:text-[24px]">
              {isLogin ? 'Log in to Exclusive' : 'Create an account'}
            </h1>

            {/* Google Sign-up Button on Sign Up view */}
            {!isLogin && (
              <>
                <button
                  type="button"
                  onClick={() => onSuccess('lera@zvape.shop', 'Lera')}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[6px] border border-[#D1D5DB] bg-white py-3 text-[13.5px] font-semibold text-[#111827] transition-colors hover:bg-gray-50"
                >
                  <span>Create account with Google</span>
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </button>

                <div className="my-5 flex items-center gap-3">
                  <span className="h-px flex-1 bg-gray-200" />
                  <span className="text-[12px] text-[#6B7280]">Or</span>
                  <span className="h-px flex-1 bg-gray-200" />
                </div>
              </>
            )}

            <form onSubmit={handleSubmit} className={isLogin ? 'mt-7 space-y-5' : 'space-y-4'}>
              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-1.5 block text-[12px] font-medium text-[#6B7280]"
                >
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full rounded-[6px] border border-[#D1D5DB] px-4 py-3 text-[13.5px] text-[#111827] placeholder-[#9CA3AF] transition-colors focus:border-[#00B8D4] focus:outline-none focus:ring-2 focus:ring-[#00B8D4]/20"
                />
              </div>

              {!isLogin && (
                <div>
                  <label
                    htmlFor="auth-fullname"
                    className="mb-1.5 block text-[12px] font-medium text-[#6B7280]"
                  >
                    Full Name
                  </label>
                  <input
                    id="auth-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-[6px] border border-[#D1D5DB] px-4 py-3 text-[13.5px] text-[#111827] placeholder-[#9CA3AF] transition-colors focus:border-[#00B8D4] focus:outline-none focus:ring-2 focus:ring-[#00B8D4]/20"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1.5 block text-[12px] font-medium text-[#6B7280]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create your password"
                    className="w-full rounded-[6px] border border-[#D1D5DB] px-4 py-3 pr-11 text-[13.5px] text-[#111827] placeholder-[#9CA3AF] transition-colors focus:border-[#00B8D4] focus:outline-none focus:ring-2 focus:ring-[#00B8D4]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#6B7280] hover:text-[#111827]"
                  >
                    {showPassword ? <Eye className="h-4.5 w-4.5" /> : <EyeOff className="h-4.5 w-4.5" />}
                  </button>
                </div>

                {isLogin && (
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {}}
                      className="cursor-pointer text-[12px] font-medium text-[#00B8D4] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 w-full cursor-pointer rounded-full bg-[#00B8D4] py-3.5 text-[14px] font-semibold text-white shadow-[0_6px_18px_rgba(0,184,212,0.28)] transition-colors hover:bg-[#009FB8]"
              >
                {isLogin ? 'Log in' : 'Create an account'}
              </button>
            </form>

            {/* Footer switch link */}
            <p className="mt-5 text-center text-[12.5px] text-[#6B7280]">
              {isLogin ? (
                <button
                  type="button"
                  onClick={() => onNavigate('signup')}
                  className="cursor-pointer transition-colors hover:text-[#00B8D4]"
                >
                  Or sign up using
                </button>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="cursor-pointer font-semibold text-[#00B8D4] hover:underline"
                  >
                    login
                  </button>
                </>
              )}
            </p>

            <AuthSocialRow />
          </div>
        </div>
      </div>
    </div>
  );
}
