import {
    Menu,
    Search,
    RefreshCw,
    Grid,
    User,
    Lightbulb,
    List,
    Moon,
    Sun,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import IconBtn from "./IconBtn";

const Header = ({
    toggleSidebar,
    searchTerm,
    setSearchTerm,
    isGrid,
    setIsGrid,
    darkMode,
    setDarkMode,
}) => {
    const navigate = useNavigate();

    return (
        <div className="fixed top-0 left-0 right-0 h-20 flex items-center justify-between px-4 md:px-8 glass-card z-50 border-b border-white/10">
            <div className="flex items-center gap-4 w-full">
                <IconBtn title="Menu">
                    <Menu onClick={toggleSidebar} />
                </IconBtn>

                <div onClick={() => navigate('/')} className="flex items-center gap-3 cursor-pointer">
                    <div className="p-2 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg">
                        <Lightbulb />
                    </div>
                    <div>
                        <h2 className="font-bold text-xl">Keep Notes</h2>
                        <p className="text-xs text-[var(--text-secondary)]">Modern Workspace</p>
                    </div>
                </div>

                <div className="hidden lg:flex items-center glass-card px-4 py-3 rounded-2xl ml-6 w-full max-w-2xl">
                    <Search size={18} className="text-[var(--text-secondary)]" />
                    <input
                        type="text"
                        placeholder="Search your notes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent outline-none px-3 w-full text-sm"
                    />
                </div>
            </div>

            <div className="flex items-center gap-2 ml-3">
                <IconBtn title="Refresh" onClick={() => window.location.reload()}>
                    <RefreshCw size={18} />
                </IconBtn>

                <IconBtn title="Theme" onClick={() => setDarkMode(!darkMode)}>
                    {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                </IconBtn>

                <IconBtn title={isGrid ? "List View" : "Grid View"} onClick={() => setIsGrid(!isGrid)}>
                    {isGrid ? <List size={18} /> : <Grid size={18} />}
                </IconBtn>

                <div className="h-11 w-11 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
                    <User size={18} />
                </div>
            </div>
        </div>
    );
};

export default Header;
