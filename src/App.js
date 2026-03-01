import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    place: "",
    name: "",
    age: ""
  });

  const [people, setPeople] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAdd = () => {
    if (!formData.place || !formData.name || !formData.age) return;

    setPeople([...people, formData]);

    setFormData({
      place: "",
      name: "",
      age: ""
    });
  };

  const handleClear = () => {
    setFormData({
      place: "",
      name: "",
      age: ""
    });
  };

  const handleRemove = (index) => {
    const updated = people.filter((_, i) => i !== index);
    setPeople(updated);
  };

  return (
    <div className="container">
      <h1>Add People to Table</h1>
      <p className="subtitle">
        Enter Place, Name, and Age, then click Add.
      </p>

      <div className="form-row">
        <div>
          <label>Place</label>
          <input
            type="text"
            placeholder="e.g. Mumbai"
            name="place"
            value={formData.place}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Name</label>
          <input
            type="text"
            placeholder="e.g. Akash"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Age</label>
          <input
            type="number"
            placeholder="e.g. 24"
            name="age"
            value={formData.age}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="buttons">
        <button className="add-btn" onClick={handleAdd}>
          Add
        </button>
        <button className="clear-btn" onClick={handleClear}>
          Clear
        </button>
      </div>

      {people.length === 0 ? (
        <div className="empty">
          No entries yet. Add your first row!
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Place</th>
              <th>Name</th>
              <th>Age</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {people.map((person, index) => (
              <tr key={index}>
                <td>{person.place}</td>
                <td>{person.name}</td>
                <td>{person.age}</td>
                <td>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(index)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;