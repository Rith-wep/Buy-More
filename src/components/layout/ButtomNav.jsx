import React from "react";
import { useLocation } from "react-router-dom";
import { Home, Grid, ShoppingCart, CreditCard } from "lucide-react";

import { useSelector } from "react-redux";
import NavButton from "../navigations/NavButton";

const BottomNav = () => {
  const location = useLocation();
  const cart = useSelector((state) => state.carts.cart);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-full max-w-md">
      <div className="flex justify-around items-center h-16 bg-[var(--color-bar)] rounded-t-xl">
        <NavButton
          icon={Home}
          label="Home"
          to="/"
          active={location.pathname === "/"}
        />

        <NavButton
          icon={Grid}
          label="Category"
          to="/category"
          active={location.pathname === "/category"}
        />

        <NavButton
          icon={ShoppingCart}
          label="Carts"
          to="/cart"
          active={location.pathname === "/cart"}
          badgeCount={cartCount}
        />

        <NavButton
          icon={CreditCard}
          label="Payments"
          to="/payment"
          active={location.pathname === "/payment"}
        />
      </div>
    </div>
  );
};

export default BottomNav;
