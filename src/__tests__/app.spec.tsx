import { render, screen } from "@testing-library/react";
import Root from "@/index";

test("renders hero name and key links", () => {
  render(<Root />);
  expect(screen.getByText(/Gábor Beszedics/i)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /LinkedIn/i })).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /Tapasztalat/i })
  ).toBeInTheDocument();
});

test("renders section headings", () => {
  render(<Root />);
  expect(screen.getByText(/Rólam/i)).toBeInTheDocument();
  expect(screen.getByText(/Szakmai tapasztalat/i)).toBeInTheDocument();
  expect(screen.getByText(/Készségek/i)).toBeInTheDocument();
  expect(screen.getByText(/Oktatás/i)).toBeInTheDocument();
  expect(screen.getByText(/Kapcsolat/i)).toBeInTheDocument();
});
