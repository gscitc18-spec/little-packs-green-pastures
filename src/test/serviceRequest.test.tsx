import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import Index from "@/pages/Index";

const { insert, toastError } = vi.hoisted(() => ({
  insert: vi.fn(),
  toastError: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({ insert }),
  },
}));

vi.mock("sonner", () => ({
  toast: { error: toastError, success: vi.fn() },
}));

class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const fill = () => {
  const name = screen.getByText("Name").closest("label")!.querySelector("input")!;
  const phone = screen.getByText("Phone / WhatsApp").closest("label")!.querySelector("input")!;
  fireEvent.change(name, { target: { value: "Rifat Chowdhury" } });
  fireEvent.change(phone, { target: { value: "+8801711223344" } });
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "Deep Cleaning Services" } });
};

describe("Quick Service Request", () => {
  beforeEach(() => {
    insert.mockReset();
    toastError.mockReset();
    (globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = IO;
  });

  afterEach(cleanup);

  it("saves the request with the chosen service and confirms it on screen", async () => {
    insert.mockResolvedValue({ error: null });
    render(<Index />);
    fill();
    fireEvent.click(screen.getByRole("button", { name: "Request Service" }));

    await waitFor(() =>
      expect(insert).toHaveBeenCalledWith({
        name: "Rifat Chowdhury",
        phone: "+8801711223344",
        email: "not-provided@pms.local",
        subject: "Service request: Deep Cleaning Services",
        message: "Service: Deep Cleaning Services\nPreferred date: Flexible",
      }),
    );
    expect(await screen.findByText("Request received!")).toBeInTheDocument();
  });

  it("does not claim success when the save fails", async () => {
    insert.mockResolvedValue({ error: { message: "boom" } });
    render(<Index />);
    fill();
    fireEvent.click(screen.getByRole("button", { name: "Request Service" }));

    await waitFor(() => expect(toastError).toHaveBeenCalled());
    expect(screen.queryByText("Request received!")).not.toBeInTheDocument();
  });

  it("asks instead of saving when the phone number is missing", async () => {
    render(<Index />);
    const name = screen.getByText("Name").closest("label")!.querySelector("input")!;
    fireEvent.change(name, { target: { value: "Rifat Chowdhury" } });
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "Deep Cleaning Services" } });
    fireEvent.click(screen.getByRole("button", { name: "Request Service" }));

    await waitFor(() => expect(toastError).toHaveBeenCalled());
    expect(insert).not.toHaveBeenCalled();
  });

  it("offers six service categories including maintenance and technical support", () => {
    render(<Index />);
    expect(screen.getAllByRole("group")).toHaveLength(6);
    expect(screen.getByRole("group", { name: "Facilities Maintenance & Technical Support" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Electrical & Plumbing Support" })).toBeInTheDocument();
  });
});
