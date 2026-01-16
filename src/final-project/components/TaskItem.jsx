function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <span className={task.completed ? "completed" : ""}>{task.text}</span>
      <button onClick={() => onToggle(task.id)}>
        {task.completed ? "Undo" : "Complete"}
      </button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}

export default TaskItem;
