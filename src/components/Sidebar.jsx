import { Lightbulb, Archive, Trash2, Tag, Pencil } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import LabelModal from "./LabelModal";

const Sidebar = ({ open }) => {
    const [showModal, setShowModal] = useState(false);
    const labels = useSelector(state => state.notes.labels);

    const linkStyle = (isActive) =>
        `flex items-center rounded-2xl mx-3 px-4 py-3 transition-all duration-300 ${open ? "gap-4" : "justify-center"} ${isActive ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg" : "hover:bg-white/10 text-[var(--text-secondary)]"}`;

    return (
        <div className={`pt-6 fixed top-20 left-0 h-[calc(100vh-5rem)] transition-all duration-300 ${open ? "w-64" : "w-20"}`}>
            <div className="space-y-2 glass-card rounded-r-3xl py-4 h-full">
                <NavLink to="/" className={({ isActive }) => linkStyle(isActive)}>
                    <Lightbulb />
                    {open && "Notes"}
                </NavLink>

                <NavLink to="/archive" className={({ isActive }) => linkStyle(isActive)}>
                    <Archive />
                    {open && "Archive"}
                </NavLink>

                <div onClick={() => setShowModal(true)} className={`flex items-center px-4 py-3 mx-3 rounded-2xl cursor-pointer transition-all duration-300 ${open ? "gap-4" : "justify-center"} hover:bg-white/10`}>
                    <Pencil />
                    {open && <span>Edit Labels</span>}
                </div>

                {labels.map((label, i) => (
                    <NavLink key={i} to={`/label/${label}`} className={({ isActive }) => linkStyle(isActive)}>
                        <Tag />
                        {open && label}
                    </NavLink>
                ))}

                {showModal && <LabelModal close={() => setShowModal(false)} />}

                <NavLink to="/trash" className={({ isActive }) => linkStyle(isActive)}>
                    <Trash2 />
                    {open && "Trash"}
                </NavLink>
            </div>
        </div>
    );
};

export default Sidebar;
