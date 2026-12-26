import { ClipboardList, User, X } from 'lucide-react';
import { UserProfile } from '../types';

interface AccountModalProps {
  activeTab: 'profile' | 'orders' | 'cancellations' | null;
  user: UserProfile;
  onClose: () => void;
  onSwitchTab: (tab: 'profile' | 'orders' | 'cancellations') => void;
}

export function AccountModal({ activeTab, user, onClose, onSwitchTab }: AccountModalProps) {
  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-[540px] overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-10 w-10 rounded-full object-cover ring-1 ring-gray-200"
            />
            <div>
              <p className="text-[14px] font-bold text-[#111827]">{user.name}</p>
              <p className="text-[12px] text-[#6B7280]">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
            aria-label="Close account modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab strip */}
        <div className="flex border-b border-gray-100 bg-gray-50 px-4">
          <button
            type="button"
            onClick={() => onSwitchTab('profile')}
            className={`flex cursor-pointer items-center gap-1.5 border-b-2 px-4 py-3 text-[13px] font-medium transition-colors ${
              activeTab === 'profile'
                ? 'border-[#00B8D4] text-[#00B8D4]'
                : 'border-transparent text-[#4B5563] hover:text-[#111827]'
            }`}
          >
            <User className="h-4 w-4" />
            Manage My Account
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('orders')}
            className={`flex cursor-pointer items-center gap-1.5 border-b-2 px-4 py-3 text-[13px] font-medium transition-colors ${
              activeTab === 'orders'
                ? 'border-[#00B8D4] text-[#00B8D4]'
                : 'border-transparent text-[#4B5563] hover:text-[#111827]'
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            My Order
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('cancellations')}
            className={`flex cursor-pointer items-center gap-1.5 border-b-2 px-4 py-3 text-[13px] font-medium transition-colors ${
              activeTab === 'cancellations'
                ? 'border-[#00B8D4] text-[#00B8D4]'
                : 'border-transparent text-[#4B5563] hover:text-[#111827]'
            }`}
          >
            <X className="h-4 w-4" />
            My Cancellations
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'profile' && (
            <div className="space-y-3.5 text-[13.5px]">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded border border-gray-200 p-3">
                  <p className="text-[11px] font-semibold uppercase text-[#6B7280]">Full Name</p>
                  <p className="mt-1 font-medium text-[#111827]">{user.name}</p>
                </div>
                <div className="rounded border border-gray-200 p-3">
                  <p className="text-[11px] font-semibold uppercase text-[#6B7280]">Role</p>
                  <p className="mt-1 font-medium text-[#111827]">{user.role}</p>
                </div>
              </div>
              <div className="rounded border border-gray-200 p-3">
                <p className="text-[11px] font-semibold uppercase text-[#6B7280]">Email Address</p>
                <p className="mt-1 font-medium text-[#111827]">{user.email}</p>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="py-6 text-center text-[13.5px] text-[#6B7280]">
              <ClipboardList className="mx-auto mb-2 h-8 w-8 text-gray-300" />
              No active orders yet. Add items to your cart to place an order.
            </div>
          )}

          {activeTab === 'cancellations' && (
            <div className="py-6 text-center text-[13.5px] text-[#6B7280]">
              <X className="mx-auto mb-2 h-8 w-8 text-gray-300" />
              You have no cancelled orders.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
