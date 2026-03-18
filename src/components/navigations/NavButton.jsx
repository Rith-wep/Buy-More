import React from "react";
import { useNavigate } from "react-router-dom";

const NavButton = ({
  icon: Icon,
  label,
  to,
  active,
  badgeCount = 0,
  badgeVariant = "count",
}) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(to)}
      className="relative flex h-full w-full flex-col items-center justify-center gap-1 px-1 py-2"
    >
      <span
        className={`absolute top-0 h-[3px] w-8 rounded-full transition-opacity ${
          active ? "bg-[#2DB14B] opacity-100" : "opacity-0"
        }`}
      />

      {/* Icon wrapper */}
      <div className="relative flex h-6 w-6 items-center justify-center">
        <Icon
          size={22}
          className={active ? "text-[#2DB14B]" : "text-gray-400"}
        />

        {/* Badge */}
        {badgeCount > 0 && (
          <span
            className="
              absolute
              right-1
              top-0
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
              ring-2
              ring-white
            "
          >
            {badgeVariant === "dot" ? "" : badgeCount > 99 ? "99+" : badgeCount}
          </span>
        )}
      </div>

      {/* Label */}
      <span
        className={`text-[11px] font-semibold ${
          active ? "text-[#2DB14B]" : "text-gray-400"
        }`}
      >
        {label}
      </span>
    </button>
  );
};

export default NavButton;
