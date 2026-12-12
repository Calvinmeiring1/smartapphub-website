export function shareImage(path: string) {
  return "https://smartapphub.co.za/social/" + (path.slice(1).replaceAll("/", "-") || "home") + ".jpg";
}
export function sectionId(heading: string) {
  return "section-" + heading.split(".")[0];
}
