import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("placeholder home page", () => {
  it("names the site", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Agentcraft" }),
    ).toBeInTheDocument();
  });

  it("shows the tagline", () => {
    render(<Home />);
    expect(
      screen.getByText("An unofficial guide to Claude Code"),
    ).toBeInTheDocument();
  });

  it("says it is not affiliated with Anthropic", () => {
    render(<Home />);
    expect(
      screen.getByText(
        /not affiliated with, endorsed by, or sponsored by Anthropic/,
      ),
    ).toBeInTheDocument();
  });
});
