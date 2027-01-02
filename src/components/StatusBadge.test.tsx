import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StatusBadge from "./StatusBadge";

describe("StatusBadge", () => {
  it("shows Available for an available book", () => {
    render(<StatusBadge available={true} />);
    expect(screen.getByText("Available")).toBeInTheDocument();
  });

  it("shows Borrowed for a borrowed book", () => {
    render(<StatusBadge available={false} />);
    expect(screen.getByText("Borrowed")).toBeInTheDocument();
  });
});
