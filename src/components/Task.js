import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, updateTask, deleteTask } from "../store";

const Task = ({ task }) => {
    const dispatch = useDispatch();
    const [editMode, setEditMode] = useState(false);
    const [desc, setDesc] = useState(task.description);

    const handleUpdate = () => {
        dispatch(updateTask({ ...task, description: desc }));
        setEditMode(false);
    };

    const handleDelete = () => {
        dispatch(deleteTask(task.id));
    };

    return (
        <div className="task-item">
            <input
                type="checkbox"
                checked={task.isDone}
                onChange={() => dispatch(toggleTask(task.id))}
            />
            {editMode ? (
                <>
                    <input
                        className="edit-input"
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                    />
                    <button onClick={handleUpdate}>Save</button>
                    <button onClick={handleDelete} style={{ background: "#e74c3c", marginLeft: "5px" }}>
                        Delete
                    </button>
                </>
            ) : (
                <>
                    <span style={{ textDecoration: task.isDone ? "line-through" : "none" }}>
                        {task.description}
                    </span>
                    <div>
                        <button onClick={() => setEditMode(true)}>Edit</button>
                        <button onClick={handleDelete} style={{ background: "#e74c3c", marginLeft: "5px" }}>
                            Delete
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Task;
