import React from "react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../store/reducers/authReducer";


const SellerMenu = ({ user }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Menu as="div" className="relative">
      <MenuButton className="flex items-center gap-2 text-white">
        <FaUserCircle className="text-2xl" />
        <span className="hidden sm:block">
          {user?.name || "Seller"}
        </span>
      </MenuButton>

      <MenuItems className="absolute right-0 mt-2 w-44 rounded-md bg-white shadow-lg">
        <MenuItem>
          {({ active }) => (
            <button
              onClick={() => navigate("/seller/profile")}
              className={`w-full px-4 py-2 text-left text-sm ${
                active ? "bg-slate-100" : ""
              }`}
            >
              Profile
            </button>
          )}
        </MenuItem>

        <MenuItem>
          {({ active }) => (
            <button
              onClick={handleLogout}
              className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-red-600 ${
                active ? "bg-slate-100" : ""
              }`}
            >
              <FaSignOutAlt />
              Logout
            </button>
          )}
        </MenuItem>
      </MenuItems>
    </Menu>
  );
};

export default SellerMenu;
