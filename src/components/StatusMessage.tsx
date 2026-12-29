import type { ReactNode } from "react";

interface StatusMessageProps {
  type?: "loading" | "error" | "info";
  children: ReactNode;
}

function StatusMessage({ type = "info", children }: StatusMessageProps) {
  return (
    <p
      className={`status-message ${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      {children}
    </p>
  );
}

export default StatusMessage;
