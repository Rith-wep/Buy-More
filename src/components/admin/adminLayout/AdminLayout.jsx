import React, { useEffect, useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { FaBars } from "react-icons/fa";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

import SideBar from "../../layout/SideBar";
import UserMenu from "./UserMenu";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "auto";
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {/* ===== HEADER ===== */}
      <header className="sticky top-0 z-40 h-16 flex items-center justify-between bg-[var(--color-bar)] px-4 shadow">
        <h1 className="text-xl font-bold text-white">LoGo</h1>
        {isAuthenticated && <UserMenu user={user} />}
      </header>

      {/* ===== MOBILE SIDEBAR ===== */}
      {isAuthenticated && (
        <Dialog
          open={sidebarOpen}
          onClose={setSidebarOpen}
          className="relative z-50 xl:hidden"
        >
          <DialogBackdrop className="fixed inset-x-0 top-16 bottom-0 bg-black/30" />

          <DialogPanel
            className="
              fixed top-16 bottom-0 left-0 w-72
              bg-[#020617]
              transform transition-transform duration-300 ease-in-out
              data-[closed]:-translate-x-full
            "
          >
            <SideBar onClose={() => setSidebarOpen(false)} />
          </DialogPanel>
        </Dialog>
      )}

      {/* ===== DESKTOP SIDEBAR ===== */}
      {isAuthenticated && (
        <div className="hidden xl:fixed xl:top-16 xl:bottom-0 xl:z-30 xl:w-80 xl:flex xl:flex-col">
          <SideBar />
        </div>
      )}

      {/* ===== MAIN CONTENT ===== */}
      <div className={isAuthenticated ? "xl:pl-80" : ""}>
        {isAuthenticated && (
          <div className="xl:hidden m-2">
            <button onClick={() => setSidebarOpen(true)}>
              <FaBars className="text-2xl text-slate-600" />
            </button>
          </div>
        )}

        <main className="p-4 sm:p-6 xl:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
