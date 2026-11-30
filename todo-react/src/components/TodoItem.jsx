import Badge from "./Badge.jsx";

function TodoItem({ todo, onToggle, onDelete }) {
  const badgeKind =
    todo.minutes > 30 ? "high" : todo.minutes >= 15 ? "medium" : "low";

  return (
    <li className={todo.done ? "is-done" : ""}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        aria-label={`Виконано: ${todo.text}`}
      />
      <span className="text">{todo.text}</span>
      <Badge kind={badgeKind}>{todo.minutes} хв</Badge>
      <button type="button" onClick={() => onDelete(todo.id)}>
        Видалити
      </button>
    </li>
  );
}

export default TodoItem;