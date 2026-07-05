import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("renders the collaborative health dashboard", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /today with early risers/i })).toBeInTheDocument();
    expect(screen.getByText(/coach notes/i)).toBeInTheDocument();
    expect(screen.getByText(/group feed/i)).toBeInTheDocument();
  });
});
