export const parseDate = (date) => new Date(date);

export const getDaysBetween = (start, end) => {
  const diff = end - start;
  return diff / (1000 * 60 * 60 * 24);
};

export const getTimelineRange = (tasks) => {
  const dates = tasks.flatMap(task => [
    parseDate(task.start),
    parseDate(task.end),
  ]);

  return {
    start: new Date(Math.min(...dates)),
    end: new Date(Math.max(...dates)),
  };
};

export const getAllMonthsOfYear = () => {
  const months = [];
  const year = 2025;
  for (let m = 0; m < 12; m++) {
    months.push(new Date(year, m, 1));
  }
  return months;
};

