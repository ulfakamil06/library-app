import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import BookForm from "./BookForm";

describe("BookForm", () => {
  it("shows an error and disables submit when the title is left empty", async () => {
    const user = userEvent.setup();
    render(<BookForm submitLabel="Add book" onSubmit={vi.fn()} />);

    await user.click(screen.getByLabelText("Title"));
    await user.tab();

    expect(screen.getByText("Title is required.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add book" })).toBeDisabled();
  });

  it("sends the typed values when the form is valid", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn().mockResolvedValue(undefined);
    render(<BookForm submitLabel="Add book" onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText("Title"), "Dune");
    await user.type(screen.getByLabelText("Author"), "Frank Herbert");
    await user.type(screen.getByLabelText("Genre"), "Science Fiction");
    await user.click(screen.getByRole("button", { name: "Add book" }));

    expect(handleSubmit).toHaveBeenCalledWith({
      title: "Dune",
      author: "Frank Herbert",
      genre: "Science Fiction",
      year: new Date().getFullYear(),
      available: true,
    });
  });
});
