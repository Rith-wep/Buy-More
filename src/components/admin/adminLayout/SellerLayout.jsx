import React, { useEffect, useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { FaBars } from "react-icons/fa";
import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import SellerSideBar from "../../layout/SellerSidebar";
import SellerMenu from "../../layout/SellerMenu";


const SellerLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "auto";
  }, [sidebarOpen]);

  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 🔐 Wrong role
  if (user?.role !== "SELLER") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 font-semibold text-lg">
          Access denied. Seller only.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {/* ===== HEADER ===== */}
      <header className="sticky top-0 z-40 h-16 flex items-center justify-between bg-[var(--color-bar)] px-4 shadow">
        <div className="flex items-center gap-3">
          <button
            className="xl:hidden text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <FaBars className="text-xl" />
          </button>

          <h1 className="text-xl font-bold text-white">
            Seller Panel
          </h1>
        </div>

        <SellerMenu user={user} />
      </header>

      {/* ===== MOBILE SIDEBAR ===== */}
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
            overflow-y-auto
          "
        >
          <SellerSideBar onClose={() => setSidebarOpen(false)} />
        </DialogPanel>
      </Dialog>

      {/* ===== DESKTOP SIDEBAR ===== */}
      <div className="hidden xl:fixed xl:top-16 xl:bottom-0 xl:z-30 xl:w-80 xl:flex xl:flex-col">
        <SellerSideBar />
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="xl:pl-80">
        <main className="p-4 sm:p-6 xl:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SellerLayout;
