import { useState, useEffect, useRef } from "react";
import { parseDate, getDaysBetween } from "../../utils/dateUtils";
import styles from "./TaskRow.module.css";

const formatDate = (date) =>
  date.toLocaleDateString("fr-FR");

export default function TaskRow({
  task,
  timelineStart,
  totalDays,
  onMove,
  onResize,
  onClick,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [resizeMode, setResizeMode] = useState(null); // "start" | "end" | null

  const interactionRef = useRef(null);
  const hasMovedRef = useRef(false);

  const startDate = parseDate(task.start);
  const endDate = parseDate(task.end);

  const startOffset =
    getDaysBetween(timelineStart, startDate);
  const duration =
    getDaysBetween(startDate, endDate) + 1;

  /* ---------------- DRAG ---------------- */

  useEffect(() => {
    if (!isDragging) return;

    document.body.style.cursor = "grabbing";
    document.body.style.userSelect = "none";

    const handleMouseMove = (e) => {
      const timelineWidth =
        document.querySelector(`.${styles.timeline}`)?.offsetWidth;
      if (!timelineWidth) return;

      const dayWidth = timelineWidth / totalDays;
      const deltaX = e.clientX - interactionRef.current.mouseX;
      const deltaDays = Math.round(deltaX / dayWidth);

      if (deltaDays === 0) return;

      hasMovedRef.current = true;

      interactionRef.current.deltaDays += deltaDays;
      interactionRef.current.mouseX = e.clientX;

      onMove(task.id, deltaDays);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      interactionRef.current = null;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  /* ---------------- RESIZE ---------------- */

  useEffect(() => {
    if (!resizeMode) return;

    document.body.style.cursor = "ew-resize";
    document.body.style.userSelect = "none";

    const handleMouseMove = (e) => {
      const timelineWidth =
        document.querySelector(`.${styles.timeline}`)?.offsetWidth;
      if (!timelineWidth) return;

      const dayWidth = timelineWidth / totalDays;
      const deltaX = e.clientX - interactionRef.current.mouseX;
      const deltaDays = Math.round(deltaX / dayWidth);

      if (deltaDays === 0) return;

      hasMovedRef.current = true;

      interactionRef.current.deltaDays += deltaDays;
      interactionRef.current.mouseX = e.clientX;

      onResize(task.id, deltaDays, resizeMode);
    };

    const handleMouseUp = () => {
      setResizeMode(null);
      interactionRef.current = null;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [resizeMode]);

  /* ---------------- TOOLTIP DATA ---------------- */

  const deltaDays = interactionRef.current?.deltaDays || 0;

  const previewStart =
    resizeMode === "start"
      ? new Date(startDate.getTime() + deltaDays * 86400000)
      : new Date(startDate.getTime() + deltaDays * 86400000);

  const previewEnd =
    resizeMode === "end"
      ? new Date(endDate.getTime() + deltaDays * 86400000)
      : new Date(endDate.getTime() + deltaDays * 86400000);

  const previewDuration =
    getDaysBetween(previewStart, previewEnd) + 1;

  const showTooltip = isDragging || resizeMode;

  return (
    <div className={styles.row}>
      <div className={styles.taskName}>{task.name}</div>

      <div className={styles.timeline}>
        <div
          className={styles.bar}
          onClick={(e) => {
            if (hasMovedRef.current) return;
            onClick?.();
          }}
          onMouseDown={(e) => {
            if (resizeMode) return;
            hasMovedRef.current = false;
            setIsDragging(true);
            interactionRef.current = {
              mouseX: e.clientX,
              deltaDays: 0,
            };
          }}
          style={{
            marginLeft: `${(startOffset / totalDays) * 100}%`,
            width: `${(duration / totalDays) * 100}%`,
            cursor: resizeMode
              ? "ew-resize"
              : isDragging
                ? "grabbing"
                : "grab",
          }}
        >
          {/* TOOLTIP START */}
          {showTooltip && (
            <div className={`${styles.tooltip} ${styles.start}`}>
              {formatDate(previewStart)}
            </div>
          )}

          {/* TOOLTIP CENTER */}
          {resizeMode && (
            <div className={`${styles.tooltip} ${styles.center}`}>
              {previewDuration}d
            </div>
          )}

          {/* TOOLTIP END */}
          {showTooltip && (
            <div className={`${styles.tooltip} ${styles.end}`}>
              {formatDate(previewEnd)}
            </div>
          )}

          {/* HANDLES */}
          <div
            className={`${styles.resizeHandle} ${styles.left}`}
            onMouseDown={(e) => {
              e.stopPropagation();
              hasMovedRef.current = false;
              setResizeMode("start");
              interactionRef.current = {
                mouseX: e.clientX,
                deltaDays: 0,
              };
            }}
          />

          <div
            className={`${styles.resizeHandle} ${styles.right}`}
            onMouseDown={(e) => {
              e.stopPropagation();
              hasMovedRef.current = false;
              setResizeMode("end");
              interactionRef.current = {
                mouseX: e.clientX,
                deltaDays: 0,
              };
            }}
          />
        </div>
      </div>
    </div>
  );
}

