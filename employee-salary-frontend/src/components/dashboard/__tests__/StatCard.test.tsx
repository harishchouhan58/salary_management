import { render, screen } from "@testing-library/react";
import { Users } from "lucide-react";
import StatCard from "../StatCard";

describe("StatCard", () => {
  it("renders title", () => {
    render(
      <StatCard
        title="Employees"
        value={100}
        icon={Users}
      />
    );

    expect(
      screen.getByText("Employees")
    ).toBeInTheDocument();
  });

  it("renders value", () => {
    render(
      <StatCard
        title="Employees"
        value={100}
        icon={Users}
      />
    );

    expect(
      screen.getByText("100")
    ).toBeInTheDocument();
  });
});