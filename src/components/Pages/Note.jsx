import React, { useState } from "react";
import useCurrentPath from "../../hooks/useCurrentPath";
import NoteCard from "../reusableComponents/cards/NoteCard";
import AddNote from "../rightSideBars/note/AddNote";
import ViewNote from "../rightSideBars/note/ViewNote";
import EditNote from "../rightSideBars/note/EditNote";
import { useAuthData } from "../../hooks/useAuthData";
import { deleteNote } from "../../api/noteApi";
import { updateData } from "../../redux/slice/authSlice";
import Delete from "../reusableComponents/Delete";
import { useDispatch } from "react-redux";

const Note = () => {
  const path = useCurrentPath();
  const dispatch = useDispatch();
  const { data, id, token } = useAuthData();
  const notes = data.note;

  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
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

  const handleDelete = async (note) => {
    const formData = { _id: note._id, crmUser: id };
    setIsLoading(true);
    const response = await deleteNote(id, formData, token);
    console.log(response, "FROM DAELETE");
    if (response.success) {
      let payload = data.note.filter((n) => n._id !== note._id);
      dispatch(
        updateData({
          note: payload,
        })
      );
      if (err) {
        setErr("");
      }
      setIsDeleteOpen(false);
      setIsLoading(!true);
    } else if (!response.success) {
      setErr(response.message + " Try Later");
      setTimeout(() => {
        setIsLoading(!true);
        setIsDeleteOpen(false);
        setErr("");
      }, 2000);
    }
  };
  const cancelDelete = () => {
    setNoteToDelete(null);
    setIsLoading(false);
    setErr("");
    setIsDeleteOpen(false);
  };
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
              handleDelete={() => {
                setNoteToDelete(t);
                setIsDeleteOpen(true);
              }}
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
      {isDeleteOpen && (
        <Delete
          onConfirm={() => {
            if (!isLoading) handleDelete(noteToDelete);
          }}
          onCancel={cancelDelete}
          err={err}
        />
      )}
    </div>
  );
};

export default Note;
