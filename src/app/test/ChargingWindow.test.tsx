import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import ChargingWindow from "../ChargingWindow";

describe("ChargingWindow", () => {
  it("po kliknięciu pokazuje wynik z backendu", async () => {
    // podrabiamy fetch: zwraca ustalone okno zamiast strzelać do serwera
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        start: "2026-06-12T09:00Z",
        end: "2026-06-12T12:00Z",
        averageCleanPercentage: 81.6,
      }),
    } as Response);

    render(<ChargingWindow />);
    const button = screen.getByText("Znajdź okno");
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/82%/)).toBeInTheDocument();
    });
  });
});
