import { createStore } from "redux";

// Action types
const ADD_TASK = "ADD_TASK";
const TOGGLE_TASK = "TOGGLE_TASK";
const UPDATE_TASK = "UPDATE_TASK";
const DELETE_TASK = "DELETE_TASK";

// Initial state
const initialState = {
    tasks: []
};

// Reducer
const taskReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TASK:
            return { ...state, tasks: [...state.tasks, action.payload] };

        case TOGGLE_TASK:
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload ? { ...task, isDone: !task.isDone } : task
                )
            };

        case UPDATE_TASK:
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload.id
                        ? { ...task, description: action.payload.description }
                        : task
                )
            };

        case DELETE_TASK:
            return {
                ...state,
                tasks: state.tasks.filter((task) => task.id !== action.payload)
            };

        default:
            return state;
    }
};

// Store
const store = createStore(
    taskReducer,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;

// Action creators
export const addTask = (task) => ({ type: ADD_TASK, payload: task });
export const toggleTask = (id) => ({ type: TOGGLE_TASK, payload: id });
export const updateTask = (task) => ({ type: UPDATE_TASK, payload: task });
export const deleteTask = (id) => ({ type: DELETE_TASK, payload: id });
