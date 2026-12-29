import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import Home from "./page";

// The language choice persists in localStorage; keep tests independent.
beforeEach(() => window.localStorage.clear());

function renderHome() {
  return render(
    <LanguageProvider>
      <Home />
    </LanguageProvider>
  );
}

it("renders every section of the landing page", () => {
  renderHome();
  expect(screen.getAllByText("PYXIS").length).toBeGreaterThan(0);
  expect(screen.getByTestId("particle-field")).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Hacemos Tu Parrilla.");
  expect(screen.getByText("Subes lo que grabaste")).toBeInTheDocument();
  expect(screen.getByText("$34.990")).toBeInTheDocument();
  expect(screen.getByText("Vicente Pareja")).toBeInTheDocument();
});

it("goes from the product to its use, its plans and the team", () => {
  const { container } = renderHome();
  const ids = Array.from(container.querySelectorAll("main section[id]")).map((s) => s.id);
  expect(ids).toEqual(["top", "how", "plans", "team"]);
});

it("switches the whole page to English when the language toggle is clicked", async () => {
  const user = userEvent.setup();
  renderHome();

  await user.click(screen.getAllByRole("button", { name: /toggle language/i })[0]);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("We make Tu Parrilla.");
  expect(screen.getByText(/Start for free/)).toBeInTheDocument();
  expect(screen.getByText("CLP 34,990")).toBeInTheDocument();
});

it("wires every header nav link to a real section id on the page", () => {
  const { container } = renderHome();
  for (const href of ["#top", "#how", "#plans", "#team"]) {
    expect(container.querySelector(`header nav a[href="${href}"]`)).not.toBeNull();
    expect(container.querySelector(href)).not.toBeNull();
  }
});

it("does not offer custom software or consulting, in either language", async () => {
  const user = userEvent.setup();
  const { container } = renderHome();
  expect(container).not.toHaveTextContent(/labs|a medida|distribuidora|consultor/i);
  await user.click(screen.getAllByRole("button", { name: /toggle language/i })[0]);
  expect(container).not.toHaveTextContent(/labs|custom software|distributor|consult/i);
});

it("no longer mentions Hermes, in either language", async () => {
  const user = userEvent.setup();
  const { container } = renderHome();
  expect(container).not.toHaveTextContent(/hermes/i);
  await user.click(screen.getAllByRole("button", { name: /toggle language/i })[0]);
  expect(container).not.toHaveTextContent(/hermes/i);
});

it("opens the contact panel when the header CTA is pressed instead of relying on mailto alone", () => {
  renderHome();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  fireEvent.click(screen.getAllByRole("link", { name: "Hablemos" })[0]);
  expect(screen.getByRole("dialog")).toBeInTheDocument();
});
