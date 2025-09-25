import React, { useState } from "react";
import { Home, Search, Film, Star, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
    const [active, setActive] = useState("home");
    const navigate = useNavigate();

    // Navigation items with their paths
    const navItems = [
        { name: "home", icon: <Home size={24} />, path: "/home" },
        { name: "search", icon: <Search size={24} />, path: "/search" },
        { name: "films", icon: <Film size={24} />, path: "/movies" },
        { name: "trending", icon: <Star size={24} />, path: "/trending" },
        { name: "myList", icon: <Plus size={24} />, path: "/my-list" },
    ];

    // Mobile navigation items
    const mobileItems = [
        { name: "home", icon: <Home size={20} />, path: "/home" },
        { name: "search", icon: <Search size={20} />, path: "/search" },
        { name: "films", icon: <Film size={20} />, path: "/movies" },
        { name: "trending", icon: <Star size={20} />, path: "/trending" },
        { name: "myList", icon: <Plus size={20} />, path: "/my-list" },
    ];

    const handleNavClick = (name: string, path: string) => {
        setActive(name);
        navigate(path);
    };

    // Desktop/Tablet Nav Item Component
    const NavItem = ({ item }: { item: typeof navItems[0] }) => {
        const isActive = active === item.name;
        return (
            <Link
                to={item.path}
                className={`transition-colors duration-200 ${
                    isActive ? "text-red-600" : "text-gray-400 hover:text-white"
                }`}
                onClick={() => setActive(item.name)}
            >
                {item.icon}
            </Link>
        );
    };

    // Mobile Nav Item Component
    const MobileNavItem = ({ item }: { item: typeof mobileItems[0] }) => {
        const isActive = active === item.name;
        return (
            <button
                onClick={() => handleNavClick(item.name, item.path)}
                className={`flex flex-col items-center transition-colors duration-200 ${
                    isActive ? "text-red-600" : "text-gray-400 hover:text-white"
                }`}
            >
                {item.icon}
                <span className="text-xs mt-1 capitalize">{item.name}</span>
            </button>
        );
    };

    return (
        <>
            {/* Desktop / Tablet Sidebar */}
            <nav className="hidden md:flex flex-col items-center justify-center gap-12 bg-black text-white p-4 w-16 min-h-screen fixed top-0 left-0 z-50">
                {navItems.map((item) => (
                    <NavItem key={item.name} item={item} />
                ))}
            </nav>

            {/* Mobile Bottom Navbar */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 flex justify-around items-center bg-black text-white h-16 z-50 shadow-lg">
                {mobileItems.map((item) => (
                    <MobileNavItem key={item.name} item={item} />
                ))}
            </nav>
        </>
    );
};

export default Navbar;