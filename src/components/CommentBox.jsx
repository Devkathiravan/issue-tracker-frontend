import { useState } from "react";
import Avatar from "./Avatar";

export default function CommentBox({ comments, onPost, dark }) {
  const [text, setText] = useState("");

  function handlePost() {
    if (!text.trim()) return;
    onPost(text.trim());
    setText("");
  }

  const textareaCls = `w-full px-3.5 py-2.5 text-sm rounded-lg border outline-none resize-y leading-relaxed transition-colors mb-3 ${
    dark
      ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500 focus:border-orange-500"
      : "bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-orange-500"
  }`;

  return (
    <div>
      {/* Comment list */}
      <div className="space-y-3 mb-4">
        {comments.length === 0 && (
          <p className={`text-sm ${dark ? "text-gray-500" : "text-gray-400"}`}>
            No comments yet. Be the first to comment.
          </p>
        )}
        {comments.map((c) => (
          <div
            key={c.id}
            className={`p-3.5 rounded-xl border ${dark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Avatar name={c.author} />
              <span className={`text-sm font-semibold ${dark ? "text-white" : "text-gray-900"}`}>
                {c.author}
              </span>
              <span className={`ml-auto text-xs font-mono ${dark ? "text-gray-600" : "text-gray-400"}`}>
                {c.time}
              </span>
            </div>
            <p className={`text-sm leading-relaxed ${dark ? "text-gray-400" : "text-gray-600"}`}>
              {c.text}
            </p>
          </div>
        ))}
      </div>

      {/* Add comment */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment…"
        rows={3}
        className={textareaCls}
      />
      <button
        onClick={handlePost}
        className="px-4 py-2 bg-orange-600 text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
      >
        Post Comment
      </button>
    </div>
  );
}
