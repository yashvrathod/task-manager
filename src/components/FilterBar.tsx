"use client";

interface FilterBarProps {
  statusFilter: string;
  priorityFilter: string;
  onStatusChange: (value: string | null) => void;
  onPriorityChange: (value: string | null) => void;
  onClear: () => void;
}

const statusOptions = [
  { value: "all", label: "All" },
  { value: "TODO", label: "To do" },
  { value: "IN_PROGRESS", label: "In progress" },
  { value: "DONE", label: "Done" },
];

const priorityOptions = [
  { value: "all", label: "All priority" },
  { value: "HIGH", label: "High" },
  { value: "MEDIUM", label: "Medium" },
  { value: "LOW", label: "Low" },
];

export default function FilterBar({
  statusFilter,
  priorityFilter,
  onStatusChange,
  onPriorityChange,
  onClear,
}: FilterBarProps) {
  const hasFilters = statusFilter !== "all" || priorityFilter !== "all";

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2 text-xs">
        {statusOptions.map((opt, i) => (
          <span key={opt.value} className="flex items-center gap-2">
            <button
              onClick={() => onStatusChange(opt.value === "all" ? null : opt.value)}
              className={`transition-colors ${
                statusFilter === opt.value
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
            {i < statusOptions.length - 1 && <span className="text-border">·</span>}
          </span>
        ))}
      </div>
      <span className="text-border hidden sm:inline">|</span>
      <div className="flex items-center gap-2 text-xs">
        {priorityOptions.map((opt, i) => (
          <span key={opt.value} className="flex items-center gap-2">
            <button
              onClick={() => onPriorityChange(opt.value === "all" ? null : opt.value)}
              className={`transition-colors ${
                priorityFilter === opt.value
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
            {i < priorityOptions.length - 1 && <span className="text-border">·</span>}
          </span>
        ))}
      </div>
      {hasFilters && (
        <button onClick={onClear} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
          Clear
        </button>
      )}
    </div>
  );
}
