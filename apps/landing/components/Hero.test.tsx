import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { Hero } from "./Hero";

function renderHero() {
  return render(
    <LanguageProvider>
      <Hero />
    </LanguageProvider>
  );
}

it("renders the Spanish headline with the product accented", () => {
  renderHero();
  expect(screen.getByText("Tu Parrilla.")).toBeInTheDocument();
});

it("sends the visitor to Tu Parrilla and says it is by invitation", () => {
  renderHero();
  expect(screen.getByRole("link", { name: "Conocer Tu Parrilla" })).toHaveAttribute(
    "href",
    "https://tu-parrilla.cl"
  );
  expect(screen.getByText("Hoy se entra con invitación.")).toBeInTheDocument();
});

it("does not repeat the wordmark above the headline", () => {
  renderHero();
  expect(screen.getByText("Pyxis Ventures")).toBeInTheDocument();
  expect(screen.queryByText("PYXIS")).not.toBeInTheDocument();
});

it("offers a scroll cue that points to the next section", () => {
  renderHero();
  expect(screen.getByRole("link", { name: /bajar/i })).toHaveAttribute("href", "#labs");
});
