import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "./App";

describe("Faizal Khan Spatial Bento Portfolio", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders hero, skills matrix, projects (excluding Aron Brain), UI showcase, and fixed footer", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Faizal Khan/i);
    expect(screen.getByText(/Engineering Stack & Domains/i)).toBeInTheDocument();
    expect(screen.getByText(/Issue Desk — Enterprise Bug & Workflow Platform/i)).toBeInTheDocument();
    expect(screen.queryByText(/Aron Brain/i)).not.toBeInTheDocument();
    expect(screen.getByLabelText(/Footer GitHub link/i)).toHaveAttribute("href", "https://github.com/faizalkhan87");
  });

  it("filters projects cleanly and opens architecture details modal", () => {
    render(<App />);
    const aiFilter = screen.getByRole("tab", { name: "AI & ML" });
    fireEvent.click(aiFilter);
    expect(screen.getByText(/Research-Zelda-AI/i)).toBeInTheDocument();
    expect(screen.queryByText(/Issue Desk/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "All" }));
    const detailsButtons = screen.getAllByRole("button", { name: /Architecture Details/i });
    fireEvent.click(detailsButtons[0]);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("submits controlled firstName and lastName fields asynchronously", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

    render(<App />);
    fireEvent.change(screen.getByPlaceholderText("First Name"), { target: { value: "Faizal" } });
    fireEvent.change(screen.getByPlaceholderText("Last Name"), { target: { value: "Khan" } });
    fireEvent.change(screen.getByPlaceholderText("Email Address"), { target: { value: "faizal@example.com" } });
    fireEvent.change(screen.getByPlaceholderText(/Tell me about your project/i), { target: { value: "Hello!" } });
    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(/Message sent!/i);
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.lastName).toBe("Khan");
  });
});
