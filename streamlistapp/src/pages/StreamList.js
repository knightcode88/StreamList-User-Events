import { useState } from "react";

export default function StreamList() {
  const [item, setItem] = useState("");
  const [list, setList] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState("");

  const addItem = (e) => {
    e.preventDefault();
    if (!item.trim()) return;
    setList([...list, { text: item, completed: false }]);
    setItem("");
  };

  const deleteItem = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updated = [...list];
    updated[index].completed = !updated[index].completed;
    setList(updated);
  };

  const startEditing = (index) => {
    setEditingIndex(index);
    setEditingText(list[index].text);
  };

  const saveEdit = () => {
    const updated = [...list];
    updated[editingIndex].text = editingText;
    setList(updated);
    setEditingIndex(null);
    setEditingText("");
  };

  return (
    <>
      <h2>
        <span className="material-symbols-outlined">queue_music</span> Your StreamList
      </h2>

      <form
        onSubmit={addItem}
        style={{ display: "flex", alignItems: "center", gap: "8px" }}
      >
        <input
          value={item}
          onChange={(e) => setItem(e.target.value)}
          placeholder="Add a new movie or show."
        />

        <button type="submit" className="icon-button">
          <span className="material-symbols-outlined icon-add">add</span>
        </button>

        <button type="button" className="icon-button" onClick={() => setList([])}>
          <span className="material-symbols-outlined icon-delete">delete</span>
        </button>

        <button
          type="button"
          className="icon-button"
          onClick={() => setList(list.map((entry) => ({ ...entry, completed: false })))}
        >
          <span className="material-symbols-outlined icon-undo">undo</span>
        </button>

        <button
          type="button"
          className="icon-button"
          onClick={() => list.length > 0 && startEditing(0)}
        >
          <span className="material-symbols-outlined icon-edit">edit</span>
        </button>
      </form>

      <ul className="stream-list">
        {list.map((entry, index) => (
          <li key={index} className={entry.completed ? "completed" : ""}>
            {editingIndex === index ? (
              <>
                <input
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <button className="icon-button" onClick={saveEdit}>
                  <span className="material-symbols-outlined icon-edit">edit</span>
                </button>
              </>
            ) : (
              <>
                <span>{entry.text}</span>

                <div className="actions">
                  {entry.completed && (
                    <button
                      className="icon-button"
                      onClick={() => toggleComplete(index)}
                    >
                      <span className="material-symbols-outlined icon-undo">undo</span>
                    </button>
                  )}

                  <button
                    className="icon-button"
                    onClick={() => startEditing(index)}
                  >
                    <span className="material-symbols-outlined icon-edit">edit</span>
                  </button>

                  <button
                    className="icon-button"
                    onClick={() => deleteItem(index)}
                  >
                    <span className="material-symbols-outlined icon-delete">delete</span>
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      {list.length === 0 && <p>Under construction - content will appear soon!</p>}
    </>
  );
}
