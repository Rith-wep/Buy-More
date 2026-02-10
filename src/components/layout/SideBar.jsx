import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { adminSidebar, sellerSidebar } from "./sidebarConfig";

const SideBar = ({ onClose }) => {
  const { user } = useSelector((state) => state.auth);

  const menu =
    user?.role === "ADMIN"
      ? adminSidebar
      : user?.role === "SELLER"
      ? sellerSidebar
      : [];

  return (
    <aside className="h-full bg-[#020617] text-slate-200">
      <nav className="flex flex-col gap-1 p-4">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={
                item.path === "/admin" ||
                item.path === "/seller"
              }
              onClick={onClose}
              className={({ isActive }) =>
                `
                flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium
                transition
                ${
                  isActive
                    ? "bg-green-600 text-white"
                    : "hover:bg-slate-800 text-slate-300"
                }
              `
              }
            >
              <Icon className="text-lg" />
            {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default SideBar;
