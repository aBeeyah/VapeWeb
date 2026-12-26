import { useState } from 'react';
import { ZVapeLogo } from './ZVapeLogo';

interface AgeVerificationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
}

export function AgeVerificationModal({ isOpen, onConfirm }: AgeVerificationModalProps) {
  const [denied, setDenied] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#6B7280]/78 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-verification-title"
    >
      <div className="animate-modal-in w-full max-w-[468px] overflow-hidden rounded-[2px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
        {/* Top solid cyan strip */}
        <div className="flex h-8 items-center justify-center bg-[#00B8D4]">
          <h2
            id="age-verification-title"
            className="text-[11px] font-bold uppercase tracking-[0.08em] text-white"
          >
            AGE VERIFICATION
          </h2>
        </div>

        {/* Body */}
        <div className="px-7 pb-8 pt-6 text-center sm:px-9">
          <div className="mb-4 flex justify-center">
            <ZVapeLogo variant="dark" className="h-12 w-auto" />
          </div>

          {!denied ? (
            <>
              <p className="text-[11.5px] leading-[1.6] text-[#374151]">
                <strong className="font-semibold text-[#111827]">
                  The products available on this website are age-restricted and intended for
                  adults of legal smoking age only.
                </strong>{' '}
                All orders placed on the website will be verified by an industry leading Age
                Verification Software for validation.
              </p>

              <p className="mt-4 text-[11.5px] leading-[1.6] text-[#4B5563]">
                By entering our website, you affirm that you are of legal smoking age in your
                jurisdiction and you agree to be Age Verified.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-5">
                <button
                  type="button"
                  onClick={onConfirm}
                  className="cursor-pointer rounded-[2px] bg-[#00B8D4] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#009FB8]"
                >
                  YES, I AM OF LEGAL AGE
                </button>
                <button
                  type="button"
                  onClick={() => setDenied(true)}
                  className="cursor-pointer rounded-[2px] border border-[#D1D5DB] bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#374151] transition-colors hover:bg-gray-50"
                >
                  NO, I DON&apos;T AGREE
                </button>
              </div>
            </>
          ) : (
            <div className="py-2">
              <p className="text-[13.5px] font-semibold text-[#111827]">
                Access Restricted
              </p>
              <p className="mt-2 text-[12px] leading-[1.6] text-[#4B5563]">
                You must be of legal smoking age in your jurisdiction to browse ZVape products.
              </p>
              <button
                type="button"
                onClick={() => setDenied(false)}
                className="mt-5 cursor-pointer rounded-[2px] border border-[#00B8D4] px-5 py-2 text-[11.5px] font-semibold text-[#00B8D4] transition-colors hover:bg-[#E0F7FA]"
              >
                Go Back
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
