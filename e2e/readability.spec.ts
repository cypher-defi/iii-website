import { expect, test } from "./fixtures";

const PARTNERS = [
  "Densit do Brasil",
  "Densyx",
  "Fundiciones Estanda",
  "Kümaş Refractories",
  "HGH Infrared",
  "Hasle Refractories",
  "BRX Sistemas",
  "Novakem",
  "Dynamis",
  "Unikon",
  "HEG Graphite",
  "Döküm Potası",
  "Claudius Peters",
  "Plattco",
  "Iteca Socadei",
  "Cicsa",
  "Cadersa",
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

test("AC-001 AC-002 all 17 partner tiles are present; the footer shows the current year and no \"Brand System\"", async ({
  page,
}) => {
  await page.goto("/");
  const partners = page.getByRole("region", { name: "Representaciones de Clase Mundial" });
  await expect(partners.getByRole("link")).toHaveCount(PARTNERS.length);
  for (const name of PARTNERS) {
    // Each link's accessible name is "<name> (abre en una pestaña nueva)"; logos are alt="".
    const link = partners.getByRole("link", {
      name: new RegExp(`^${escape(name)}\\s.*\\(abre en una pestaña nueva\\)$`),
    });
    await expect(link, name).toHaveCount(1);
  }

  const copyright = page.getByRole("contentinfo").getByText(/Todos los derechos reservados/);
  await expect(copyright).toContainText(`© ${new Date().getFullYear()} Inversiones Industriales Ibarra.`);
  await expect(page.locator("body")).not.toContainText("Brand System");
});
