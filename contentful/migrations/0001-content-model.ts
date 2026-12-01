import type Migration from "contentful-migration";
import type { IFieldOptions, IValidation } from "contentful-migration";

/**
 * Initial content model. Pages are an ordered list of section entries; each
 * section references the items it shows (projects, pillars, steps…), so
 * editors reorder anything by dragging references.
 */

type Widget =
  | "singleLine"
  | "multipleLine"
  | "numberEditor"
  | "tagEditor"
  | "entryLinksEditor"
  | "slugEditor"
  | "dropdown"
  | "urlEditor";

interface FieldSpec extends IFieldOptions {
  id: string;
  name: string;
  help: string;
  widget?: Widget;
  settings?: Record<string, string>;
}

interface Options {
  required?: boolean;
  validations?: IValidation[];
}

const SLUG = "^[a-z0-9]+(?:-[a-z0-9]+)*$";
const slugMessage = "Lowercase letters, numbers and dashes, e.g. my-project.";

// Field factories, so each content type below reads as a list of fields.
const symbol = (
  id: string,
  name: string,
  help: string,
  { required = true, validations = [] }: Options = {},
): FieldSpec => ({ id, name, help, type: "Symbol", required, validations });

const longText = (
  id: string,
  name: string,
  help: string,
  { required = true, validations = [] }: Options = {},
): FieldSpec => ({
  id,
  name,
  help,
  type: "Text",
  required,
  validations,
  widget: "multipleLine",
});

const list = (
  id: string,
  name: string,
  help: string,
  { required = true }: Options = {},
): FieldSpec => ({
  id,
  name,
  help,
  type: "Array",
  required,
  items: { type: "Symbol" },
  widget: "tagEditor",
});

const refs = (
  id: string,
  name: string,
  types: string[],
  help: string,
  { required = true, validations = [] }: Options = {},
): FieldSpec => ({
  id,
  name,
  help,
  type: "Array",
  required,
  validations,
  items: {
    type: "Link",
    linkType: "Entry",
    validations: [{ linkContentType: types }],
  },
  widget: "entryLinksEditor",
});

const choice = (
  id: string,
  name: string,
  values: string[],
  help: string,
): FieldSpec => ({
  ...symbol(id, name, help, { validations: [{ in: values }] }),
  widget: "dropdown",
});

const slug = (help: string): FieldSpec => ({
  ...symbol("slug", "Slug", help, {
    validations: [
      { unique: true },
      { regexp: { pattern: SLUG }, message: slugMessage },
    ],
  }),
  widget: "slugEditor",
  settings: { trackingFieldId: "title" },
});

// Fields every section shares.
const internalName = symbol(
  "internalName",
  "Internal name",
  "Only shown in Contentful, to find the entry, e.g. “Home · Manifesto”.",
);
const label = symbol(
  "label",
  "Label",
  "Small mono label above the section, e.g. “Process”.",
);
const headline = (required = true) =>
  symbol(
    "headline",
    "Headline",
    "First half of the headline, in full color. The orange full stop is added for you.",
    { required },
  );
const headlineDim = symbol(
  "headlineDim",
  "Headline (dimmed)",
  "Optional second half, shown dimmed. Keep the whole headline short.",
  { required: false },
);
const meta = symbol(
  "meta",
  "Meta",
  "Optional note on the right of the label row.",
  { required: false },
);
const layout = (values: string[], help: string) =>
  choice("layout", "Layout", values, help);

interface TypeSpec {
  name: string;
  description: string;
  displayField: string;
  fields: FieldSpec[];
}

const sectionTypes: Record<string, TypeSpec> = {
  sectionManifesto: {
    name: "Section · Manifesto",
    description: "A large statement that lights up word by word on scroll.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      longText(
        "statement",
        "Statement",
        "One or two sentences. Leave off the final full stop; it is added in orange.",
        { validations: [{ size: { max: 300 } }] },
      ),
      list("keywords", "Keywords", "Pills shown under the statement."),
    ],
  },
  sectionPillars: {
    name: "Section · Pillars",
    description: "The service pillars, as stacked cards or full detail.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      headline(false),
      headlineDim,
      layout(
        ["stack", "detail"],
        "Stack: sticky cards with a link to Services (home). Detail: one full section per pillar (Services page); label and headline are not shown.",
      ),
      refs("pillars", "Pillars", ["pillar"], "Drag to reorder."),
    ],
  },
  sectionWork: {
    name: "Section · Selected work",
    description: "A curated, numbered list of projects.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      headline(),
      headlineDim,
      refs("projects", "Projects", ["project"], "Featured projects, in order."),
    ],
  },
  sectionProcess: {
    name: "Section · Process",
    description: "How a project runs, as numbered steps.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      headline(),
      headlineDim,
      layout(
        ["timeline", "grid"],
        "Timeline: large cards that travel sideways on scroll. Grid: a compact four-up summary (headline hidden).",
      ),
      refs("steps", "Steps", ["processStep"], "Shown in this order."),
    ],
  },
  sectionStats: {
    name: "Section · Numbers",
    description: "Headline numbers with a scrolling marquee below.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      headline(),
      refs("stats", "Stats", ["stat"], "Four reads best."),
      list(
        "marqueeItems",
        "Marquee items",
        "Phrases that scroll across the page.",
      ),
    ],
  },
  sectionStory: {
    name: "Section · Story",
    description: "A few paragraphs beside the Loop mark.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      headline(),
      longText(
        "body",
        "Body",
        "Separate paragraphs with a blank line. The first paragraph is full strength, the rest muted.",
      ),
    ],
  },
  sectionPrinciples: {
    name: "Section · Principles",
    description: "Short title + body items, as cards or a numbered list.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      meta,
      headline(),
      headlineDim,
      layout(
        ["cards", "list"],
        "Cards: three-up grid (headline hidden). List: numbered rows beside the headline.",
      ),
      refs("items", "Items", ["principle"], "Shown in this order."),
    ],
  },
  sectionFounder: {
    name: "Section · Founder",
    description: "A founder card with stats below.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      symbol("name", "Name", "Full name."),
      symbol("role", "Role", "e.g. “Founder · Engineer & designer”."),
      longText("bio", "Bio", "Two or three sentences."),
      symbol("linkLabel", "Link label", "e.g. “Portfolio ↗”."),
      {
        ...symbol("linkUrl", "Link URL", "Full URL, starting with https://.", {
          validations: [
            {
              regexp: { pattern: "^https?://" },
              message: "Start with https://",
            },
          ],
        }),
        widget: "urlEditor",
      },
      refs("stats", "Stats", ["stat"], "Four reads best."),
    ],
  },
  sectionEngagements: {
    name: "Section · Engagements",
    description: "Ways to work together, as cards.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      meta,
      headline(),
      headlineDim,
      refs("engagements", "Engagements", ["engagement"], "Three reads best."),
    ],
  },
  sectionFaq: {
    name: "Section · FAQ",
    description:
      "Questions and answers. Also published as FAQ structured data for search.",
    displayField: "internalName",
    fields: [
      internalName,
      label,
      headline(),
      headlineDim,
      refs("faqs", "Questions", ["faq"], "Shown in this order."),
    ],
  },
};

const itemTypes: Record<string, TypeSpec> = {
  page: {
    name: "Page",
    description:
      "A site page: hero, search snippet and an ordered list of sections. The slug must match a route in the code (home, work, services, about).",
    displayField: "title",
    fields: [
      symbol(
        "title",
        "Title",
        "Page name: the browser tab title and the label above the hero.",
      ),
      slug("Matches the route: home, work, services or about."),
      symbol(
        "seoDescription",
        "SEO description",
        "The snippet search engines and share cards show. Aim for about 155 characters; search cuts off longer ones.",
        { validations: [{ size: { max: 200 } }] },
      ),
      headline(),
      headlineDim,
      longText("intro", "Intro", "The lead paragraph under the headline.", {
        required: false,
      }),
      refs(
        "sections",
        "Sections",
        Object.keys(sectionTypes),
        "The page body, top to bottom. Drag to reorder. The closing call to action is added for you.",
        { required: false },
      ),
    ],
  },
  project: {
    name: "Project",
    description:
      "A case study. Every published project appears on /work, newest year first, and gets its own page at /work/[slug].",
    displayField: "title",
    fields: [
      symbol("title", "Title", "Project name, e.g. “Atlas”."),
      slug("The page address: /work/[slug]. Changing it breaks old links."),
      symbol("client", "Client", "Client or company name."),
      {
        id: "year",
        name: "Year",
        help: "Year shipped, e.g. 2025.",
        type: "Integer",
        required: true,
        validations: [{ range: { min: 2000, max: 2100 } }],
        widget: "numberEditor",
      },
      symbol("category", "Category", "e.g. “Agentic system”."),
      refs(
        "disciplines",
        "Disciplines",
        ["pillar"],
        "The pillars this project belongs to. Drives the filter on /work.",
        { validations: [{ size: { min: 1, max: 3 } }] },
      ),
      symbol(
        "summary",
        "Summary",
        "One sentence for lists, search and share cards. Up to 160 characters.",
        { validations: [{ size: { max: 160 } }] },
      ),
      longText("challenge", "Challenge", "What the client was up against."),
      longText("approach", "Approach", "What we designed and built."),
      longText("outcome", "Outcome", "What changed for them."),
      list("services", "Services", "Services delivered, e.g. “Evals”."),
      list("stack", "Stack", "Tools and tech, e.g. “Next.js”."),
      refs(
        "results",
        "Results",
        ["projectResult"],
        "Three headline results read best.",
        { validations: [{ size: { min: 1, max: 6 } }] },
      ),
      choice(
        "coverPattern",
        "Cover pattern",
        ["orbit", "grid", "stack", "wave"],
        "Pattern for the generated cover art.",
      ),
      {
        id: "coverHue",
        name: "Cover hue",
        help: "Color wheel angle for the cover, 0–360 (0 red, 30 orange, 150 green, 210 blue).",
        type: "Integer",
        required: true,
        validations: [{ range: { min: 0, max: 360 } }],
        widget: "numberEditor",
      },
    ],
  },
  projectResult: {
    name: "Project result",
    description: "One headline result on a case study.",
    displayField: "label",
    fields: [
      symbol("value", "Value", "Short and bold, e.g. “−60%” or “<1h”."),
      symbol("label", "Label", "What the value measures."),
    ],
  },
  pillar: {
    name: "Pillar",
    description:
      "A discipline (AI, Product, Brand) grouping services. Used by pillar sections and the /work filter.",
    displayField: "title",
    fields: [
      symbol("title", "Title", "e.g. “AI systems”."),
      symbol(
        "key",
        "Key",
        "Short ID used in links (/services#ai). Lowercase, no spaces.",
        {
          validations: [
            { unique: true },
            { regexp: { pattern: SLUG }, message: slugMessage },
          ],
        },
      ),
      symbol("shortName", "Short name", "Filter label on /work, e.g. “AI”."),
      headline(),
      headlineDim,
      longText("summary", "Summary", "Two sentences."),
      refs("services", "Services", ["service"], "Shown in this order."),
      list("deliverables", "Deliverables", "What clients get, as tags."),
    ],
  },
  service: {
    name: "Service",
    description: "One service inside a pillar.",
    displayField: "title",
    fields: [
      symbol("title", "Title", "e.g. “MCP servers”."),
      longText("summary", "Summary", "One sentence."),
      list("capabilities", "Capabilities", "Two or three short phrases."),
    ],
  },
  processStep: {
    name: "Process step",
    description: "One step in how a project runs.",
    displayField: "title",
    fields: [
      symbol("title", "Title", "One word reads best, e.g. “Discover”."),
      symbol("duration", "Duration", "e.g. “Weeks 2–3”."),
      longText("body", "Body", "Two sentences."),
      list("outputs", "Outputs", "What the step produces."),
    ],
  },
  stat: {
    name: "Stat",
    description: "A number that counts up, with an optional suffix.",
    displayField: "label",
    fields: [
      {
        id: "value",
        name: "Value",
        help: "The number only, e.g. 25.",
        type: "Number",
        required: true,
        widget: "numberEditor",
      },
      symbol("suffix", "Suffix", "Shown after the number, e.g. “+” or “M+”.", {
        required: false,
      }),
      symbol("label", "Label", "What the number counts."),
    ],
  },
  principle: {
    name: "Principle",
    description: "A short title + body, used for values and working rules.",
    displayField: "title",
    fields: [
      symbol("title", "Title", "A few words."),
      longText("body", "Body", "One sentence."),
    ],
  },
  engagement: {
    name: "Engagement",
    description: "A way to work together, e.g. Sprint or Partnership.",
    displayField: "title",
    fields: [
      symbol("title", "Title", "One word reads best."),
      symbol("duration", "Duration", "e.g. “2 weeks” or “Monthly”."),
      longText("body", "Body", "One or two sentences."),
      list("includes", "Includes", "What's included, three items."),
    ],
  },
  faq: {
    name: "FAQ",
    description: "A question and its answer.",
    displayField: "question",
    fields: [
      symbol("question", "Question", "Phrase it the way a client would ask."),
      longText("answer", "Answer", "Plain text, two or three sentences."),
    ],
  },
};

export default function contentModel(migration: Migration) {
  const types = { ...sectionTypes, ...itemTypes };
  for (const [id, { fields, displayField, ...spec }] of Object.entries(types)) {
    const type = migration.createContentType(id, spec);
    for (const { id: fieldId, help, widget, settings, ...field } of fields) {
      type.createField(fieldId, field);
      type.changeFieldControl(fieldId, "builtin", widget ?? "singleLine", {
        helpText: help,
        ...settings,
      });
    }
    // Set last: the display field must already exist.
    type.displayField(displayField);
  }
}
