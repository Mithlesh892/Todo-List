const Read = (props) => {
  const todos = props.todos;
  const settodos = props.settodos;

  // Deleting processs....
  const deleteHandler = (id) => {
    let deletedTodo = todos.filter((todos) => todos.id != id);
    settodos(deletedTodo);
  };

  const randerTodo = todos.map((todos) => (
    <li
      key={todos.id}
      className="flex justify-between items-center p-3 bg-gray-50 rounded-md"
    >
      <span className="text-gray-700">{todos.title}</span>
      <button
        onClick={() => deleteHandler(todos.id)}
        className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition duration-200"
      >
        Delete
      </button>
    </li>
  ));

  return (
    <div className="w-[40%] mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
        PENDING TODO
      </h1>
      <ol className="space-y-2">{randerTodo}</ol>
    </div>
  );
};

export default Read;
