import { nanoid } from "nanoid";
import { useState } from "react";

const Create = (props) => {
  const todos = props.todos;
  const settodos = props.settodos;
  const [title, settitle] = useState("");
  const submitChange = (e) => {
    e.preventDefault();

    // Prevent empty todos
    if (title.trim() === "") {
      alert("Please enter a todo title!");
      return;
    }

    let newTodo = {
      id: nanoid(),
      title: title.trim(),
      isCompleted: false,
    };

    settodos([...todos, newTodo]);
    settitle("");
  };
  // console.log(todos);

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
        SET REMINDAR FOR TASKS
      </h1>
      <form onSubmit={submitChange} className="space-y-4">
        <input
          value={title}
          onChange={(e) => settitle(e.target.value)}
          type="text"
          placeholder="Enter todo title"
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-200"
        >
          Add Todo List
        </button>
      </form>
    </div>
  );
};

export default Create;
