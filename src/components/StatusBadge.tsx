interface StatusBadgeProps {
  available: boolean;
}

function StatusBadge({ available }: StatusBadgeProps) {
  return (
    <span className={`badge ${available ? "available" : "borrowed"}`}>
      {available ? "Available" : "Borrowed"}
    </span>
  );
}

export default StatusBadge;
