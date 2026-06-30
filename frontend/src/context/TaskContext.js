import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { taskService } from '../services/api';

const TaskContext = createContext();

const initialState = {
  tasks: [],
  loading: true,
  error: null,
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, loading: false, error: null };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t._id === action.payload._id ? action.payload : t
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t._id !== action.payload),
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await taskService.getAll();
      dispatch({ type: 'SET_TASKS', payload: res.data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Impossible de joindre le serveur' });
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = useCallback(async (task) => {
    const res = await taskService.create(task);
    dispatch({ type: 'ADD_TASK', payload: res.data });
    return res.data;
  }, []);

  const updateTask = useCallback(async (id, updates) => {
    const res = await taskService.update(id, updates);
    dispatch({ type: 'UPDATE_TASK', payload: res.data });
    return res.data;
  }, []);

  const deleteTask = useCallback(async (id) => {
    await taskService.delete(id);
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  return (
    <TaskContext.Provider
      value={{ ...state, fetchTasks, addTask, updateTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
