import React from "react";
import { useNavigate } from "react-router-dom";

const NavButton = ({ icon: Icon, label, to, active, badgeCount = 0 }) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(to)}
      className="flex flex-col items-center justify-center text-white relative"
    >
      {/* Icon wrapper */}
      <div className="relative">
        <Icon
          size={24}
          className={active ? "text-yellow-400" : "text-white"}
        />

        {/* Badge */}
        {badgeCount > 0 && (
          <span
            className="
              absolute
              -top-2
              -right-2
              bg-red-500
              text-white
              text-[10px]
              font-bold
              w-5
              h-5
              flex
              items-center
              justify-center
              rounded-full
            "
          >
            {badgeCount > 99 ? "99+" : badgeCount}
          </span>
        )}
      </div>

      {/* Label */}
      <span
        className={`text-xs font-medium ${
          active ? "text-yellow-400 italic" : "text-white"
        }`}
      >
        {label}
      </span>
    </button>
  );
};

export default NavButton;
