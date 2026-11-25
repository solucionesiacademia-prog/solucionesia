import { describe, it, expect } from "vitest";
import { projectMeta, featuredProjects, publicProjects, internalProjects } from "@/data/projects";
import { translations } from "@/i18n/translations";

const titleAt = (i: number) => translations.es.portfolio.projects[i].title;

describe("portfolio visibility", () => {
  it("shows exactly the 4 agreed public projects", () => {
    expect(publicProjects.map(titleAt).sort()).toEqual(
      ["Grosso", "Picca", "SocioGym Pro", "Ventix"].sort()
    );
  });

  it("keeps own products out of the public portfolio", () => {
    expect(internalProjects.map(titleAt).sort()).toEqual(
      ["FitCoach Hub", "FutMatch", "Invita Digital", "MarketingMaster"].sort()
    );
  });

  it("features only public projects in the home carousel", () => {
    expect(featuredProjects).toHaveLength(4);
    expect(featuredProjects.every((i) => publicProjects.includes(i))).toBe(true);
    expect(featuredProjects.map(titleAt).sort()).toEqual(
      ["Grosso", "Picca", "SocioGym Pro", "Ventix"].sort()
    );
  });
});

describe("services offer", () => {
  it("has no fixed prices on the services page", () => {
    expect("packages" in translations.es.servicios).toBe(false);
    expect("desde" in translations.es.servicios).toBe(false);
  });

  it("uses the agreed services page heading", () => {
    expect(translations.es.servicios.heading).toBe(
      "Soluciones digitales para problemas digitales."
    );
  });

  it("routes consultations to the indicated area, not a person", () => {
    const automation = translations.es.services.items[2].description;
    expect(automation).toContain("área indicada");
    expect(automation).not.toContain("persona");
  });
});
