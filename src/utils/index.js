import { current } from "@reduxjs/toolkit";
import { FaBoxOpen, FaHome, FaStore, FaThList } from "react-icons/fa";
import { href } from "react-router-dom";

export const adminNavigation = [
    {
        name: "Dashboard", 
        href: "/admin", 
        icon: FaHome, 
        current: true
    }, {
        name: "Products",
        href: "/admin/product",
        icon: FaBoxOpen
    }, {
        name: "Categories",
        href: "/admin/categories",
        icon: FaThList
    },{ 
        name: "Seller",
        href: "/admin/seller",
        icon: FaStore
    }
    
]