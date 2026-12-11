import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

function fillForm(password, confirmation) {
  fireEvent.change(screen.getByLabelText(/^Name$/), {
    target: { value: "Test User" },
  });

  fireEvent.change(screen.getByLabelText(/^Email$/), {
    target: { value: "test@example.com" },
  });

  fireEvent.change(screen.getByLabelText(/^Password$/), {
    target: { value: password },
  });

  fireEvent.change(
    screen.getByLabelText(/^Confirm your Password$/),
    {
      target: { value: confirmation },
    }
  );
}

test("renders the registration form", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: "Create account" })
  ).toBeInTheDocument();
});

test("rejects mismatched passwords", () => {
  render(<App />);

  fillForm("TestPassword123!", "DifferentPassword");

  fireEvent.click(
    screen.getByRole("button", { name: "Register" })
  );

  expect(screen.getByRole("alert")).toHaveTextContent(
    "Les mots de passe sont différents"
  );
});

test("displays the result without exposing the password", () => {
  render(<App />);

  fillForm("TestPassword123!", "TestPassword123!");

  fireEvent.click(
    screen.getByRole("button", { name: "Register" })
  );

  expect(
    screen.getByRole("heading", { name: "Result" })
  ).toBeInTheDocument();

  expect(
    screen.getByText("Name: Test User")
  ).toBeInTheDocument();

  expect(
    screen.queryByText("TestPassword123!")
  ).not.toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", {
      name: "Edit your information",
    })
  );

  expect(
    screen.getByRole("heading", { name: "Create account" })
  ).toBeInTheDocument();

  expect(screen.getByLabelText(/^Password$/)).toHaveValue("");
});
