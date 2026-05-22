import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

const MainLayout = () => {
    const [open, setOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [isGrid, setIsGrid] = useState(true);
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("theme") === "dark";
    });

    useEffect(() => {
        document.documentElement.classList.toggle("dark", darkMode);
        localStorage.setItem("theme", darkMode ? "dark" : "light");
    }, [darkMode]);

    const toggleSidebar = () => {
        if (window.innerWidth < 550) return;
        setOpen(!open);
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 550) setOpen(false);
        };

        handleResize();
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-all duration-300">
            <Header
                toggleSidebar={toggleSidebar}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                isGrid={isGrid}
                setIsGrid={setIsGrid}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            <Sidebar open={open} />

            <div className={`pt-24 px-3 sm:px-6 transition-all duration-300 ${open ? "md:ml-64" : "md:ml-20"}`}>
                <Outlet context={{ searchTerm, isGrid }} />
            </div>
        </div>
    );
};

export default MainLayout;
