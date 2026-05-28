import { useState } from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import StreamList from "./pages/StreamList";
import Movies from "./pages/Movies";
import Cart from "./pages/Cart";
import About from "./pages/About";

export default function App() {
  const [list, setList] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState("");

  const addItem = (text) => {
    if (!text.trim()) return;
    setList([...list, { text, completed: false }]);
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
      <nav>
        <div className="left-links">
          <NavLink to="/" end>
            <span className="material-symbols-outlined">queue_music</span>
            StreamList
          </NavLink>

          <NavLink to="/movies">
            <span className="material-symbols-outlined">movie</span>
            Movies
          </NavLink>
        </div>

        <div className="right-links">
          <NavLink to="/cart">
            <span className="material-symbols-outlined">shopping_cart</span>
            Cart
          </NavLink>

          <NavLink to="/about">
            <span className="material-symbols-outlined">info</span>
            About
          </NavLink>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route
            path="/"
            element={
              <StreamList
                list={list}
                addItem={addItem}
                deleteItem={deleteItem}
                toggleComplete={toggleComplete}
                startEditing={startEditing}
                saveEdit={saveEdit}
                editingIndex={editingIndex}
                editingText={editingText}
                setEditingText={setEditingText}
              />
            }
          />

          <Route
            path="/movies"
            element={
              <Movies
                list={list}
                addItem={addItem}
                deleteItem={deleteItem}
                toggleComplete={toggleComplete}
                startEditing={startEditing}
                saveEdit={saveEdit}
                editingIndex={editingIndex}
                editingText={editingText}
                setEditingText={setEditingText}
                setList={setList}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                list={list}
                addItem={addItem}
                deleteItem={deleteItem}
                toggleComplete={toggleComplete}
                startEditing={startEditing}
                saveEdit={saveEdit}
                editingIndex={editingIndex}
                editingText={editingText}
                setEditingText={setEditingText}
              />
            }
          />

          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </>
  );
}
