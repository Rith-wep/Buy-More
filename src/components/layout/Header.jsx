import React from "react";
import { User } from "lucide-react";

const Header = () => {
  return (
    <div className="flex items-center justify-between px-4 py-2 rounded-b-md bg-[var(--color-bar)] border-b border-[var(--color-border)] top-0 left-0 right-0">
      
      {/* Left: Logo + Company */}
      <div className="flex flex-col items-center ml-4 gap-2">
        <div className="w-16 h-16 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white font-bold">
          Lo-Go 
        </div>
      </div>

      {/* Right: User */}
      <div className="flex flex-col items-center gap-2 mr-4">
        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
          <User size={18} className="text-gray-600" />
        </div>

        <span className="text-[var(--color-text-primary)] text-sm font-bold text-white">
          Sovannarith
        </span>
        
      </div>

    </div>
  );
};

export default Header;
