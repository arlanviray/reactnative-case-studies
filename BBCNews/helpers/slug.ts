/** Route name for a section label, e.g. "US & Canada" -> "us-and-canada" */
export const toSlug = (label: string) =>
  label.replaceAll(" ", "-").replace("&", "and").toLowerCase();
