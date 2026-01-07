import { useState } from "react";

export function NewTodoForm({ onSubmit }) {
  // Props - destructured
  // props.onSubmit
  const [newItem, setNewItem] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // prevents the page from refreshing
    if (newItem === "") return;

    onSubmit(newItem);
    // addTodo(newItem)

    setNewItem("");
  }
  return (
    <form onSubmit={handleSubmit} className="new-item-form">
      <div className="form-row">
        <label htmlFor="item">New Item</label>
        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          type="text"
          id="item"
        />
      </div>
      <button className="btn">Add</button>
    </form>
  );
}
