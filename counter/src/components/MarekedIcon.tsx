import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import bookMarkImg from "../Assets/bookmark.png";

const BookmarkWidget: React.FC = () => {
  const navigate = useNavigate();
  const bookmarks = useSelector((state: RootState) => state.bookmarks);

  return (
    <button
      onClick={() => navigate("/bookmarked")}
      className="fixed bottom-6 right-6 bg-slate-300 hover:bg-slate-300 text-white p-4 rounded-full shadow-lg z-50 transition duration-300 flex items-center justify-center cursor-pointer"
      title="View Bookmarked Plans"
    >
      <img src={bookMarkImg} alt="Book Marked" className="w-6"></img>

      {bookmarks.length > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full shadow">
          {bookmarks.length}
        </span>
      )}
    </button>
  );
};

export default BookmarkWidget;
