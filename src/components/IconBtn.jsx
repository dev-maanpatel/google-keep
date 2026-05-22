const IconBtn = ({
    children,
    onClick,
    title
}) => {
    return (
        <div className="relative group">
            <button
                onClick={onClick}
                className="p-2 rounded-full hover:bg-gray-100 transition"
            >
                {children}
            </button>

            <div className="
                absolute top-12 left-1/2
                -translate-x-1/2
                bg-gray-800 text-white
                text-xs px-2 py-1 rounded
                opacity-0 group-hover:opacity-100
                transition duration-200
                whitespace-nowrap
                pointer-events-none
                z-50
            ">
                {title}
            </div>
        </div>
    );
};

export default IconBtn;