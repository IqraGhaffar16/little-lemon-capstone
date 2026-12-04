import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Little Lemon heading and reservation section", () => {
  render(<App />);
  const headingElement = screen.getByText(/reserve a table/i);
  expect(headingElement).toBeInTheDocument();
});
