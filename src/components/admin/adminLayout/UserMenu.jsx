import React, { useState } from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { FaUserCircle } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../../store/reducers/authReducer";

const UserMenu = ({ user }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const handleSellerLogin = () => {
    handleClose();
    dispatch(logout()); // optional but recommended
    navigate("/login", { replace: true });
  };

  return (
    <>
      {/* Trigger */}
      <button
        onClick={handleOpen}
        className="flex items-center gap-2 text-white focus:outline-none"
      >
        <FaUserCircle className="text-2xl" />
        <div className="hidden sm:flex flex-col items-start text-xs">
          <span className="font-semibold">{user?.name || "User"}</span>
          <span className="opacity-80">
            {user?.role === "ADMIN" ? "Administrator" : "Seller"}
          </span>
        </div>
      </button>

      {/* Dropdown */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        {/* Current role */}
        <MenuItem disabled>
          {user?.role === "ADMIN" ? "Administrator" : "Seller"}
        </MenuItem>

        {/* Seller option (only show if admin) */}
        {user?.role === "ADMIN" && (
          <MenuItem onClick={handleSellerLogin}>
            Seller
          </MenuItem>
        )}

        <MenuItem
          onClick={handleLogout}
          className="text-red-600"
        >
          Logout
        </MenuItem>
      </Menu>
    </>
  );
};

export default UserMenu;
