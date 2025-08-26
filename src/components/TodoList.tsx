// Displays a list of todos.

import React from "react";
import TodoListItem from "./TodoListItem";

interface TodoListProps {
  todos: { title: string; description: string; completedOn?: string }[];
  onDelete: (index: number) => void;
  onComplete?: (index: number) => void;
  isCompleted?: boolean;
}

const TodoList: React.FC<TodoListProps> = ({
  todos,
  onDelete,
  onComplete,
  isCompleted = false,
}) => {
  return (
    <div className="todo-list">
      {todos.map((item, index) => (
        <TodoListItem
          key={index}
          item={item}
          index={index}
          onDelete={onDelete}
          onComplete={onComplete}
          isCompleted={isCompleted}
        />
      ))}
    </div>
  );
};

export default TodoList;
