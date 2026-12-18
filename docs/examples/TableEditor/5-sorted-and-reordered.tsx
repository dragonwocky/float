import { DateInput, Input, TableEditor, type Sort } from "@dragonwocky/float";
import { createSignal } from "solid-js";

type Task = { task: string; owner: string; due: string };

const compare: Record<string, (a: Task, b: Task) => number> = {
  task: (a, b) => a.task.localeCompare(b.task),
  owner: (a, b) => a.owner.localeCompare(b.owner),
  due: (a, b) => a.due.localeCompare(b.due),
};

// sorting puts the tasks themselves in order, so they can still be moved by hand after; moving
// one clears the sort, as they're no longer in its order
export default function SortedAndReordered() {
  const [tasks, setTasks] = createSignal<Task[]>([
      { task: "Write release notes", owner: "Sam", due: "2027-01-08" },
      { task: "Check backups", owner: "Alex", due: "2027-01-04" },
      { task: "Review the budget", owner: "Robin", due: "2027-01-12" },
      { task: "Book the venue", owner: "Alex", due: "2027-01-06" },
    ]),
    [sort, setSort] = createSignal<Sort>();
  const sortBy = (next: Sort | undefined) => {
    setSort(next);
    if (next) setTasks((all) => all.toSorted((a, b) => next.dir * compare[next.by](a, b)));
  };
  return (
    <TableEditor
      label="Tasks"
      rows={tasks()}
      setRows={setTasks}
      reorder
      sort={sort()}
      setSort={sortBy}
      columns={[
        {
          label: "Task",
          key: "task",
          sort: true,
          cell: (task, set, i) => (
            <Input
              label={`Task ${i + 1}`}
              hideLabel
              value={task().task}
              setValue={(value) => set({ ...task(), task: value })}
            />
          ),
        },
        {
          label: "Owner",
          key: "owner",
          width: "9rem",
          sort: true,
          cell: (task, set, i) => (
            <Input
              label={`Owner of task ${i + 1}`}
              hideLabel
              value={task().owner}
              setValue={(owner) => set({ ...task(), owner })}
            />
          ),
        },
        {
          label: "Due",
          key: "due",
          width: "10rem",
          sort: true,
          cell: (task, set, i) => (
            <DateInput
              label={`Due date of task ${i + 1}`}
              hideLabel
              value={task().due}
              setValue={(due) => set({ ...task(), due: due ?? "" })}
            />
          ),
        },
      ]}
    />
  );
}
