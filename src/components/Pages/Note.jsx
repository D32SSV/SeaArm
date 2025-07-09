import React, { useState } from "react";
import useCurrentPath from "../../hooks/useCurrentPath";
import NoteCard from "../reusableComponents/cards/NoteCard";
import AddNote from "../rightSideBars/note/AddNote";
import ViewNote from "../rightSideBars/note/ViewNote";
import EditNote from "../rightSideBars/note/EditNote";
import { useAuthData } from "../../hooks/useAuthData";

const Note = () => {
  const path = useCurrentPath();
  const { data } = useAuthData();
  const notes = data.note;
  console.log(data);
  
  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [isEditNoteOpen, setIsEditNoteOpen] = useState(false);
  const [isViewNoteOpen, setIsViewNoteOpen] = useState(false);
  const [selectedNoteForView, setSelectedNoteForView] = useState(null);
  const [selectedNoteForEdit, setSelectedNoteForEdit] = useState(null);

  const handleAddNoteSideBar = () => {
    setIsAddNoteOpen((prev) => !prev);
  };

  const handleViewNoteSideBar = (note = null) => {
    setSelectedNoteForView(note);
    setIsViewNoteOpen((prev) => !prev);
  };
  const handleEditNoteSideBar = (note = null) => {
    setSelectedNoteForEdit(note);
    setIsEditNoteOpen((prev) => !prev);
  };
  const handleCloseSideBar = () => {
    setSelectedNoteForView(null);
    setIsViewNoteOpen(false);
  };
  // console.table(notes);
  return (
    <div className="overflow-auto px-2 h-[calc(100vh-7rem)]">
      <div className="collabDiv">
        <p className="collabHeading">Your {path}s</p>
        <button className="collabButton" onClick={() => handleAddNoteSideBar()}>
          Add Note
        </button>
      </div>
      <div className="flex items-center justify-start gap-8 flex-wrap my-6">
        {notes?.map((t, id) => {
          return (
            <NoteCard
              key={id}
              note={t}
              handleClick={() => handleViewNoteSideBar(t)}
            />
          );
        })}
      </div>

      <AddNote isOpen={isAddNoteOpen} onClose={handleAddNoteSideBar} />
      <EditNote
        isOpen={isEditNoteOpen}
        onClose={handleEditNoteSideBar}
        note={selectedNoteForEdit}
      />
      <ViewNote
        isOpen={isViewNoteOpen}
        onClose={handleCloseSideBar}
        note={selectedNoteForView}
        handleEdit={handleEditNoteSideBar}
      />
    </div>
  );
};

export default Note;
