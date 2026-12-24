import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { Labs } from "./Labs";

function renderLabs() {
  return render(
    <LanguageProvider>
      <Labs />
    </LanguageProvider>
  );
}

it("renders the Labs section under the #labs anchor with its headline", () => {
  const { container } = renderLabs();
  expect(container.querySelector("#labs")).toBeInTheDocument();
  expect(screen.getByText("a medida")).toBeInTheDocument();
});

it("offers a way to write to Pyxis", () => {
  renderLabs();
  expect(screen.getByRole("link", { name: "Escríbenos" })).toHaveAttribute(
    "href",
    expect.stringContaining("mailto:equipo@pyxis-latam.cl")
  );
});

it("renders the anonymised case of the B2B office-supplies distributor", () => {
  renderLabs();
  expect(screen.getByText(/Distribuidora B2B de insumos de oficina/)).toBeInTheDocument();
  expect(screen.getAllByText(/ERP/).length).toBeGreaterThan(0);
  expect(screen.getByText(/departamento de marketing/i)).toBeInTheDocument();
});
