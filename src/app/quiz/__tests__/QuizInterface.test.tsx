import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import QuizInterface from "../page";

afterEach(cleanup);

describe("QuizInterface", () => {
  it("renders the quiz question and options", () => {
    render(<QuizInterface />);
    expect(screen.getByText("Quiz")).toBeInTheDocument();
    expect(
      screen.getByText("What is the capital of Japan?"),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Tokyo")).toBeInTheDocument();
    expect(screen.getByLabelText("Kyoto")).toBeInTheDocument();
  });

  it("shows correct result on submit", () => {
    render(<QuizInterface />);
    fireEvent.click(screen.getByLabelText("Tokyo"));
    fireEvent.click(screen.getByRole("button", { name: "submit" }));
    expect(screen.getByText("Accurate!")).toBeInTheDocument();
  });

  it("shows incorrect result on wrong answer", () => {
    render(<QuizInterface />);
    fireEvent.click(screen.getByLabelText("Kyoto"));
    fireEvent.click(screen.getByRole("button", { name: "submit" }));
    expect(
      screen.getByText("Inaccurate. The answer is Tokyo."),
    ).toBeInTheDocument();
  });
});
