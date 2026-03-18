import React from "react";
import { User } from "lucide-react";

const Header = () => {
  return (
    <div className="sticky top-0 left-0 right-0 z-40 rounded-b-[2rem] bg-gradient-to-r from-[#2DB14B] via-[#38ba57] to-[#269844] px-4 pb-5 pt-3 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Left: Logo + Company */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-sm font-extrabold tracking-[0.2em] text-white backdrop-blur-sm">
            LOGO
          </div>
        </div>

        {/* Right: User */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
            <User size={18} className="text-white" />
          </div>

          <span className="text-xs font-bold tracking-wide text-white">
            Sovannarith
          </span>
        </div>
      </div>
    </div>
  );
};

export default Header;
