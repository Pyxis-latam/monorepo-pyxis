import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { Team } from "./Team";

function renderTeam() {
  return render(
    <LanguageProvider>
      <Team />
    </LanguageProvider>
  );
}

it("renders the CEO with a credential line, without expanding the card", () => {
  renderTeam();
  expect(screen.getByText("Vicente Pareja")).toBeInTheDocument();
  expect(screen.getByText("CEO")).toBeInTheDocument();
  expect(screen.getByText(/200\+ personas/)).toBeInTheDocument();
  expect(screen.getAllByRole("button")).toHaveLength(1);
});

it("keeps the profile card collapsed until the name is clicked", () => {
  renderTeam();
  expect(screen.queryByRole("link", { name: /LinkedIn/i })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /Vicente Pareja/ }));

  expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/vicentepareja/"
  );
});
