import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const { insert } = vi.hoisted(() => ({ insert: vi.fn() }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: vi.fn(() => ({ insert })) },
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

import ContactPage from "@/pages/Contact";
import { supabase } from "@/integrations/supabase/client";
import { MemoryRouter } from "react-router-dom";

function renderContact() {
  return render(
    <MemoryRouter>
      <ContactPage />
    </MemoryRouter>,
  );
}

function fillContactForm() {
  const inputs = document.querySelectorAll("input");
  fireEvent.change(inputs[0], { target: { value: "  Nora Bellweather  " } });
  fireEvent.change(inputs[1], { target: { value: "nora@example.com" } });
  fireEvent.change(inputs[2], { target: { value: "(541) 555-0177" } });
  fireEvent.change(document.querySelector("select")!, {
    target: { value: "Boarding Question" },
  });
  fireEvent.change(document.querySelector("textarea")!, {
    target: { value: "We need boarding for two bonded cats." },
  });
}

describe("contact form", () => {
  beforeEach(() => {
    insert.mockReset();
  });

  it("saves a trimmed message to contact_messages and confirms", async () => {
    insert.mockResolvedValue({ error: null });
    renderContact();

    fillContactForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => expect(insert).toHaveBeenCalledOnce());
    expect(supabase.from).toHaveBeenCalledWith("contact_messages");
    expect(insert).toHaveBeenCalledWith({
      name: "Nora Bellweather",
      email: "nora@example.com",
      phone: "(541) 555-0177",
      subject: "Boarding Question",
      message: "We need boarding for two bonded cats.",
    });
    await waitFor(() =>
      expect(screen.getByText("Message Sent!")).toBeInTheDocument(),
    );
  });

  it("does not claim the message was sent when saving fails", async () => {
    insert.mockResolvedValue({ error: { message: "insert failed" } });
    renderContact();

    fillContactForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => expect(insert).toHaveBeenCalledOnce());
    expect(screen.queryByText("Message Sent!")).not.toBeInTheDocument();
  });

  it("saves nothing when the message is too short", async () => {
    insert.mockResolvedValue({ error: null });
    renderContact();

    const inputs = document.querySelectorAll("input");
    fireEvent.change(inputs[0], { target: { value: "Nora Bellweather" } });
    fireEvent.change(inputs[1], { target: { value: "nora@example.com" } });
    fireEvent.change(document.querySelector("textarea")!, {
      target: { value: "too short" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() =>
      expect(screen.getByText("Message must be at least 10 characters")).toBeInTheDocument(),
    );
    expect(insert).not.toHaveBeenCalled();
  });
});
