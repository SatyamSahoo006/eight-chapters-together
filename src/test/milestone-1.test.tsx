import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { parseDisplayDate } from "@/lib/journey-content";
import { MuseumExperience } from "@/routes/index";

describe("parseDisplayDate", () => {
  it("accepts valid DD/MM/YYYY dates including leap days", () => {
    expect(parseDisplayDate("14/02/2001")).toEqual({
      isoDate: "2001-02-14",
      displayDate: "14/02/2001",
    });
    expect(parseDisplayDate("29/02/2000")).toEqual({
      isoDate: "2000-02-29",
      displayDate: "29/02/2000",
    });
  });

  it("rejects impossible calendar dates and malformed inputs", () => {
    expect(parseDisplayDate("31/02/2001")).toBeNull();
    expect(parseDisplayDate("29/02/2001")).toBeNull();
    expect(parseDisplayDate("2001-02-14")).toBeNull();
    expect(parseDisplayDate("14/02/1899")).toBeNull();
    expect(parseDisplayDate("")).toBeNull();
  });
});

describe("Milestone 1: Opening Experience", () => {
  it("renders Welcome without photographs and discloses creator visibility", () => {
    render(<MuseumExperience />);

    expect(screen.getByRole("heading", { name: /the museum of us/i })).toBeInTheDocument();
    expect(screen.getByText(/saved and visible to the creator/i)).toBeInTheDocument();
    expect(document.querySelectorAll("img")).toHaveLength(0);
  });

  it("validates DD/MM/YYYY birthday discovery and walks through Chapters II-V", () => {
    render(<MuseumExperience />);

    // Chapter I -> Chapter II
    fireEvent.click(screen.getByRole("button", { name: /enter the exhibition/i }));
    expect(screen.getByRole("heading", { name: /a date worth remembering/i })).toBeInTheDocument();

    // Invalid date shows alert
    const input = screen.getByLabelText(/your birthday/i);
    fireEvent.change(input, { target: { value: "31022001" } });
    expect(input).toHaveValue("31/02/2001");
    fireEvent.click(screen.getByRole("button", { name: /confirm date/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/valid calendar date/i);

    // Valid date confirms and unlocks Chapter III
    fireEvent.change(input, { target: { value: "14022001" } });
    expect(input).toHaveValue("14/02/2001");
    fireEvent.click(screen.getByRole("button", { name: /confirm date/i }));
    expect(screen.getByText("14/02/2001")).toBeInTheDocument();

    // Chapter II -> Chapter III (Apology)
    fireEvent.click(screen.getByRole("button", { name: /proceed to chapter iii/i }));
    expect(screen.getByRole("heading", { name: /an honest apology/i })).toBeInTheDocument();

    // Chapter III -> Chapter IV (Promise)
    fireEvent.click(screen.getByRole("button", { name: /to promise/i }));
    expect(screen.getByRole("heading", { name: /what i can promise you/i })).toBeInTheDocument();

    // Chapter IV -> Chapter V (Royal Letter)
    fireEvent.click(screen.getByRole("button", { name: /to royal letter/i }));
    expect(
      screen.getByRole("heading", { name: /sealed until you are ready/i }),
    ).toBeInTheDocument();

    // Break the wax seal to unfold the letter
    fireEvent.click(screen.getByRole("button", { name: /break the wax seal/i }));
    expect(screen.getByRole("heading", { name: /unfolded for you/i })).toBeInTheDocument();
    expect(screen.getByText(/my dearest,/i)).toBeInTheDocument();
  });
});
