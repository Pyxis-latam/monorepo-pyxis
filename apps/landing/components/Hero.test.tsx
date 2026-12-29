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

it("sends the visitor to Tu Parrilla and says how to get in", () => {
  renderHero();
  expect(screen.getByRole("link", { name: "Crear mi cuenta" })).toHaveAttribute(
    "href",
    "https://tu-parrilla.cl"
  );
  expect(screen.getByText(/Partes gratis/)).toBeInTheDocument();
});

it("does not repeat the wordmark above the headline", () => {
  renderHero();
  expect(screen.getByText("El producto de Pyxis")).toBeInTheDocument();
  expect(screen.queryByText("PYXIS")).not.toBeInTheDocument();
});

it("offers a scroll cue that points to the next section", () => {
  renderHero();
  expect(screen.getByRole("link", { name: /bajar/i })).toHaveAttribute("href", "#how");
});
