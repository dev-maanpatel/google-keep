import { useSelector, useDispatch } from "react-redux";
import {
    Trash2,
    RotateCcw,
    Archive as ArchiveIcon,
} from "lucide-react";

import {
    deleteNote,
    unarchiveNote,
} from "../features/notes/notesSlice";

const Archive = () => {
    const dispatch = useDispatch();
    const archive = useSelector(
        (state) => state.notes.archive
    );

    return (
        <div className="px-4">
            <h1 className="text-lg font-semibold mt-4">
                Archive
            </h1>

            {archive.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[75vh] text-center">
                    <ArchiveIcon
                        size={120}
                        strokeWidth={1}
                        className="text-gray-300 mb-6"
                    />

                    <h2 className="text-2xl font-medium text-gray-500">
                        Your archived notes appear here
                    </h2>

                    <p className="text-gray-400 mt-2">
                        Archive notes to keep them organized
                    </p>
                </div>
            ) : (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {archive.map((note) => (
                        <div
                            key={note.id}
                            className="bg-white p-4 rounded-xl border hover:shadow transition"
                        >
                            {note.title && (
                                <h2 className="font-semibold text-lg">
                                    {note.title}
                                </h2>
                            )}

                            {note.content && (
                                <p className="text-sm mt-1">
                                    {note.content}
                                </p>
                            )}

                            <div className="flex justify-end gap-2 mt-3">
                                <button
                                    onClick={() =>
                                        dispatch(
                                            unarchiveNote(note.id)
                                        )
                                    }
                                    className="p-2 rounded-full hover:bg-gray-100"
                                >
                                    <RotateCcw
                                        size={18}
                                        className="text-gray-600"
                                    />
                                </button>

                                <button
                                    onClick={() =>
                                        dispatch(
                                            deleteNote(note.id)
                                        )
                                    }
                                    className="p-2 rounded-full hover:bg-red-100"
                                >
                                    <Trash2
                                        size={18}
                                        className="text-red-500"
                                    />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Archive;