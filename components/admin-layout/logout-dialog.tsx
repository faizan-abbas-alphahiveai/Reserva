"use client";

import { Dialog } from "@headlessui/react";
import React from "react";

type LogoutDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const LogoutDialog: React.FC<LogoutDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-sm rounded-xl bg-white p-6 shadow-lg">
          <Dialog.Title className="text-lg font-semibold text-gray-800">
            Logout from Account
          </Dialog.Title>

          <Dialog.Description className="mt-2 text-sm text-gray-600">
            Are you sure you want to log out? You’ll need to sign in again to
            access your account.
          </Dialog.Description>

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-end">
            <button
              onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition text-center"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex-1 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition text-center"
            >
              Logout
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default LogoutDialog;
