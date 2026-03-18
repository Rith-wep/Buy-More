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
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-md grid-cols-4 items-center border-t border-gray-100 px-2 pb-safe">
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
