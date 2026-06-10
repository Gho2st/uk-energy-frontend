import { render, screen } from "@testing-library/react";
import DayChart from "../DayChart";

describe("DayChart", () => {
  it("pokazuje zaokrąglony procent czystej energii", () => {
    render(
      <DayChart
        date="2026-06-09"
        mix={{ wind: 37.1, gas: 20.2, nuclear: 11.7 }}
        cleanPercentage={59.300000000000004}
      />,
    );

    expect(screen.getByText("Czysta energia: 59%")).toBeInTheDocument();
  });
});
