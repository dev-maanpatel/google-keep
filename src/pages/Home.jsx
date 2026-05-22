import { useSelector } from "react-redux";
import { useOutletContext } from "react-router-dom";

import NoteInput from "../components/NoteInput";
import NoteCard from "../components/NoteCard";

const Home = () => {
    const notes = useSelector(
        (state) => state.notes.notes
    );

    const {
        searchTerm,
        isGrid,
    } = useOutletContext();

    const filteredNotes = notes.filter(
        (note) =>
            note.title
                ?.toLowerCase()
                .includes(
                    searchTerm.toLowerCase()
                ) ||
            note.content
                ?.toLowerCase()
                .includes(
                    searchTerm.toLowerCase()
                )
    );

    return (
        <div className="px-3 sm:px-5 md:px-10 lg:px-16 xl:px-24">
            <div className="max-w-2xl mx-auto">
                <NoteInput />
            </div>

            <div
                className={`mt-8 pb-10 ${
                    isGrid
                        ? "grid gap-4 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3"
                        : "flex flex-col gap-4"
                }`}
            >
                {filteredNotes.length > 0 ? (
                    filteredNotes.map(
                        (note) => (
                            <div
                                key={note.id}
                                className="w-full"
                            >
                                <NoteCard
                                    note={note}
                                />
                            </div>
                        )
                    )
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center min-h-[60vh] text-center">
                        <h2 className="text-2xl text-gray-500">
                            No notes found
                        </h2>

                        <p className="text-gray-400 mt-2">
                            Create a note or
                            try another search
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;