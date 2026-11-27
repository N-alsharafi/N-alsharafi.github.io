export interface SectionRef {
  id: string;
  num: string;
  nav: string;
}

export const SECTIONS: SectionRef[] = [
  { id: "masthead", num: "00", nav: "Index" },
  { id: "track-record", num: "01", nav: "Experience" },
  { id: "education", num: "02", nav: "Education" },
  { id: "work", num: "03", nav: "Work" },
  { id: "archive", num: "04", nav: "Archive" },
  { id: "missions", num: "05", nav: "Missions" },
  { id: "contact", num: "06", nav: "Contact" },
];
