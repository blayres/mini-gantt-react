import { useState } from "react";
import { tasks as initialTasks } from "../../data/tasks";
import { getDaysBetween, getAllMonthsOfYear } from "../../utils/dateUtils";
import TaskRow from "./TaskRow";
import TaskModal from "./TaskModal";
import styles from "./Gantt.module.css";

export default function Gantt() {
  const [selectedTask, setSelectedTask] = useState(null);
  const [tasks, setTasks] = useState(initialTasks);
  const timelineStart = new Date("2025-01-01");
  const timelineEnd = new Date("2025-12-31");
  const totalDays =
    getDaysBetween(timelineStart, timelineEnd) + 1;
  const months = getAllMonthsOfYear();

  const moveTask = (taskId, deltaDays) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;

        const start = new Date(task.start);
        const end = new Date(task.end);

        start.setDate(start.getDate() + deltaDays);
        end.setDate(end.getDate() + deltaDays);

        if (start < timelineStart) return task;
        if (end > timelineEnd) return task;

        return {
          ...task,
          start: start.toISOString().slice(0, 10),
          end: end.toISOString().slice(0, 10),
        };
      })
    );
  };

  const resizeTask = (taskId, deltaDays, side) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;

        const start = new Date(task.start);
        const end = new Date(task.end);

        if (side === "end") {
          end.setDate(end.getDate() + deltaDays);
          if (end <= start || end > timelineEnd) return task;
        }

        if (side === "start") {
          start.setDate(start.getDate() + deltaDays);
          if (start >= end || start < timelineStart) return task;
        }

        return {
          ...task,
          start: start.toISOString().slice(0, 10),
          end: end.toISOString().slice(0, 10),
        };
      })
    );
  };

  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
    setSelectedTask(null);
  };

  const handleAddTask = () => {
    const today = new Date();
    const start = today.toISOString().slice(0, 10);

    const endDate = new Date(today);
    endDate.setDate(endDate.getDate() + 7);
    const end = endDate.toISOString().slice(0, 10);

    const newTask = {
      id: crypto.randomUUID(),
      name: "Nouvelle tâche",
      description: "",
      start,
      end,
    };

    setTasks((prev) => [...prev, newTask]);
    setSelectedTask(newTask);
  };

  const deleteTask = (taskId) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== taskId)
    );
  };

  return (
    <>
      <button
        className={styles.addTaskBtn}
        onClick={handleAddTask}
      >
        + Ajouter une tâche
      </button>

      <div className={styles.gantt}>
        <div className={styles.header}>
          <div className={styles.taskColumn}>Tasks</div>
          <div className={styles.timeline}>
            {months.map((month, i) => (
              <div
                key={i}
                className={styles.month}
                style={{ width: `${100 / 12}%` }}
              >
                {month.toLocaleDateString("fr-FR", {
                  month: "short",
                })}
              </div>
            ))}
          </div>
        </div>

        {tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            timelineStart={timelineStart}
            totalDays={totalDays}
            onMove={moveTask}
            onResize={resizeTask}
            onOpen={setSelectedTask}
            onClick={() => setSelectedTask(task)}
          />
        ))}
        {selectedTask && (
          <TaskModal
            task={selectedTask}
            onClose={() => setSelectedTask(null)}
            onSave={updateTask}
            onDelete={deleteTask}
          />
        )}
      </div>
    </>
  );
}
