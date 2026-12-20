/* =====================================================================
   sections.js  —  THE PAGE SECTIONS AND THEIR ORDER (one list for all)
   =====================================================================
   App.jsx renders the sections from this list, the side navigation shows
   the same list, and the section numbers (01, 02, ...) come from the
   position in it. So the order, the numbers and the menu always match.

   NORMAL_ORDER     the usual order
   RECRUITER_ORDER  the order in Recruiter mode (professional info first)

   To rename a menu item: change its label.
   To move a section: change its position in the order lists.
   ===================================================================== */
export const SECTIONS = {
  work:       { label: "Work" },
  about:      { label: "About" },
  skills:     { label: "Skills" },
  experience: { label: "Experience" },
  playbook:   { label: "Playbook" },
  contact:    { label: "Contact" },
};

export const NORMAL_ORDER = ["work", "about", "skills", "experience", "playbook", "contact"];
export const RECRUITER_ORDER = ["experience", "skills", "work", "about", "playbook", "contact"];

/* The sections in display order, each with its id, label and number ("01"...) */
export function orderedSections(recruiter) {
  return (recruiter ? RECRUITER_ORDER : NORMAL_ORDER).map((id, i) => ({
    id,
    label: SECTIONS[id].label,
    number: String(i + 1).padStart(2, "0"),
  }));
}
