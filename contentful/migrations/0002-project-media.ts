import type Migration from "contentful-migration";

/**
 * Real project imagery: a cover per theme, a screenshot gallery and a link
 * to the live site or source. The generated cover stays as the fallback for
 * projects without a cover image.
 */
export default function projectMedia(migration: Migration) {
  const project = migration.editContentType("project");
  const imagesOnly = [{ linkMimetypeGroup: ["image" as const] }];

  project
    .createField("url")
    .name("Link")
    .type("Symbol")
    .validations([
      { regexp: { pattern: "^https?://" }, message: "Start with https://" },
    ]);
  project.changeFieldControl("url", "builtin", "urlEditor", {
    helpText:
      "Optional. The live site or source code. GitHub links show as “View source”.",
  });

  project
    .createField("coverInk")
    .name("Cover (Ink)")
    .type("Link")
    .linkType("Asset")
    .validations(imagesOnly);
  project.changeFieldControl("coverInk", "builtin", "assetLinkEditor", {
    helpText:
      "Cover on the dark theme, 16:10 (e.g. 3200 × 2000) on Ink. The description is the alt text. Leave empty to use the generated cover.",
  });

  project
    .createField("coverPaper")
    .name("Cover (Paper)")
    .type("Link")
    .linkType("Asset")
    .validations(imagesOnly);
  project.changeFieldControl("coverPaper", "builtin", "assetLinkEditor", {
    helpText:
      "Optional cover for the light theme, same size on Paper. Falls back to the Ink cover.",
  });

  project
    .createField("gallery")
    .name("Gallery")
    .type("Array")
    .items({ type: "Link", linkType: "Asset", validations: imagesOnly })
    .validations([{ size: { max: 12 } }]);
  project.changeFieldControl("gallery", "builtin", "assetLinksEditor", {
    helpText:
      "Optional screenshots, in order. The first is shown wide. Each asset's description is its caption and alt text.",
  });

  project.changeFieldControl("coverPattern", "builtin", "dropdown", {
    helpText: "Pattern for the generated cover, used when there's no image.",
  });

  project.moveField("url").afterField("stack");
  project.moveField("coverInk").afterField("results");
  project.moveField("coverPaper").afterField("coverInk");
  project.moveField("gallery").afterField("coverPaper");
}
