import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Tag } from "lucide-react";
import NoteCard from "../components/NoteCard";

const LabelPage = () => {
    const { name } = useParams();

    const notes = useSelector(
        (state) => state.notes.notes
    );

    const filtered = notes.filter(
        (note) => note.labels?.includes(name)
    );

    return (
        <div className="p-5">
            {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[75vh] text-center">
                    <Tag
                        size={120}
                        strokeWidth={1}
                        className="text-gray-300 mb-6"
                    />

                    <h2 className="text-2xl font-medium text-gray-500">
                        No notes with this label
                    </h2>

                    <p className="text-gray-400 mt-2">
                        Notes tagged with "{name}" will appear here
                    </p>
                </div>
            ) : (
                <>
                    <h2 className="text-xl font-semibold mb-4">
                        {name}
                    </h2>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filtered.map((note) => (
                            <NoteCard
                                key={note.id}
                                note={note}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default LabelPage;