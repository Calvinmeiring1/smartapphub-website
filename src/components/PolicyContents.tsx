import { sectionId } from "./pageLinks";

export default function PolicyContents({ sections, privacy = false }: {
  sections: { heading: string }[];
  privacy?: boolean;
}) {
  return (
    <nav aria-label="Document contents" className="my-8 rounded-xl border border-white/20 p-5">
      <p className="mb-3 font-semibold">On this page</p>
      <div className="grid text-sm text-blue-200 sm:grid-cols-2 sm:gap-x-4">
        {privacy && <a className="py-3 hover:underline" href="#website-enquiries">Website project enquiries</a>}
        {sections.map(({ heading }) => (
          <a className="py-3 hover:underline" key={heading} href={"#" + sectionId(heading)}>{heading}</a>
        ))}
      </div>
    </nav>
  );
}
