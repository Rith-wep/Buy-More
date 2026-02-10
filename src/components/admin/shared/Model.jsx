import { Dialog, DialogPanel } from "@headlessui/react";
import { RxCross1 } from "react-icons/rx";

const Model = ({ open, setOpen, title, children }) => {
  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      className="relative z-50"
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 transition-opacity" />

      {/* Sliding panel container */}
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <DialogPanel
              className="
                pointer-events-auto w-screen max-w-[800px]
                transform transition ease-in-out duration-300
                data-[closed]:translate-x-full
                bg-white shadow-xl
              "
            >
              <div className="flex h-full flex-col overflow-y-auto">
                
                {/* Header */}
                <div className="flex items-center justify-between border-b px-6 py-4">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {title}
                  </h2>
                  <button onClick={() => setOpen(false)}>
                    <RxCross1 className="text-2xl text-gray-700" />
                  </button>
                </div>

                {/* Content */}
                <div className="relative flex-1 p-6">
                  {children}
                </div>

              </div>
            </DialogPanel>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default Model;
