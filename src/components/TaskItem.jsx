function TaskItem({ task }) {
  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${task.id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        alert('Task deleted!');
        window.location.reload();
      }
    } catch (err) {
      console.error(err);
      alert('Error deleting task');
    }
  };

  return (
    <li style={{ marginBottom: '10px' }}>
      <strong>{task.title}</strong> - {task.description} - <em>{task.status}</em>
      <button onClick={handleDelete} style={{ marginLeft: '10px' }}>Delete</button>
    </li>
  );
}

export default TaskItem;
