// Renders a single todo item.

import React from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { BsCheckLg } from "react-icons/bs";

interface TodoListItemProps {
  item: { title: string; description: string; completedOn?: string };
  index: number;
  onDelete: (index: number) => void;
  onComplete?: (index: number) => void;
  isCompleted?: boolean;
}

const TodoListItem: React.FC<TodoListItemProps> = ({
  item,
  index,
  onDelete,
  onComplete,
  isCompleted = false,
}) => {
  return (
    <div className="todo-list-item" key={index}>
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {isCompleted && <p><small>Completed On: {item.completedOn}</small></p>}
      </div>
      <div>
        <AiOutlineDelete
          className="icon"
          onClick={() => onDelete(index)}
          title="Delete?"
        />
        {!isCompleted && onComplete && (
          <BsCheckLg
            className="check-icon"
            onClick={() => onComplete(index)}
            title="Complete?"
          />
        )}
      </div>
    </div>
  );
};

export default TodoListItem;
