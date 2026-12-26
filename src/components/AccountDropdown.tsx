import { ClipboardList, LogOut, User, X } from 'lucide-react';
import { UserProfile } from '../types';

interface AccountDropdownProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onManageAccount: () => void;
  onMyOrders: () => void;
  onMyCancellations: () => void;
  onLogout: () => void;
}

export function AccountDropdown({
  user,
  isOpen,
  onClose,
  onManageAccount,
  onMyOrders,
  onMyCancellations,
  onLogout,
}: AccountDropdownProps) {
  if (!isOpen) return null;

  return (
    <div
      className="animate-dropdown-in absolute right-0 top-[calc(100%+12px)] z-50 w-[264px] rounded-xl border border-gray-100 bg-white pb-4 pt-3 shadow-[0_14px_40px_rgba(0,0,0,0.16)]"
      role="menu"
      aria-label="Account menu"
    >
      {/* Header row with avatar, name, role, close button */}
      <div className="flex items-center justify-between px-4 pb-3">
        <div className="flex items-center gap-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="h-11 w-11 rounded-full object-cover ring-1 ring-gray-200"
          />
          <div className="leading-tight">
            <p className="text-[14px] font-semibold text-[#111827]">{user.name}</p>
            <p className="text-[12px] text-[#6B7280]">{user.role}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-800"
          aria-label="Close account menu"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Menu items */}
      <div className="flex flex-col">
        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onManageAccount();
            onClose();
          }}
          className="flex w-full cursor-pointer items-center gap-3 bg-[#B2EBF2]/75 px-4 py-2.5 text-left text-[13.5px] font-medium text-[#00A5BE] transition-colors hover:bg-[#B2EBF2]"
        >
          <User className="h-4 w-4 shrink-0" />
          <span>Manage My Account</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onMyOrders();
            onClose();
          }}
          className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[13.5px] font-medium text-[#374151] transition-colors hover:bg-gray-50 hover:text-[#111827]"
        >
          <ClipboardList className="h-4 w-4 shrink-0 text-[#4B5563]" />
          <span>My Order</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onMyCancellations();
            onClose();
          }}
          className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[13.5px] font-medium text-[#374151] transition-colors hover:bg-gray-50 hover:text-[#111827]"
        >
          <X className="h-4 w-4 shrink-0 text-[#4B5563]" />
          <span>My Cancellations</span>
        </button>
      </div>

      {/* Log Out cyan action button */}
      <div className="mt-3 px-4">
        <button
          type="button"
          onClick={() => {
            onLogout();
            onClose();
          }}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#00B8D4] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#009FB8]"
        >
          <span>Log Out</span>
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
