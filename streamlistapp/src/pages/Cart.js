export default function Cart({
  list,
  addItem,
  deleteItem,
  toggleComplete,
  startEditing,
  saveEdit,
  editingIndex,
  editingText,
  setEditingText,
  setList
}) {
  return (
    <>
      <h2>
        <span className="material-symbols-outlined">shopping_cart</span> Cart
      </h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addItem(editingText);
          setEditingText("");
        }}
        style={{ display: "flex", alignItems: "center", gap: "8px" }}
      >
        <input
          value={editingText}
          onChange={(e) => setEditingText(e.target.value)}
          placeholder="Add an item to your cart list."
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
          onClick={() =>
            setList(list.map((entry) => ({ ...entry, completed: false })))
          }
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
    </>
  );
}
