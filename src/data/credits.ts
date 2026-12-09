// Acting, puppetry and screen credits for /credits.
// SOURCE: "Peyvand Sadeghian - CV - Performance" (the version in the project files on 9 Dec 2026),
// copied as written there. This file is a stopgap: once credits are rows in the Notion
// database (Whose work = Credit), the page should read from Notion and this file goes.
// To add a credit until then: add one line to the right list, newest first.
// `page` is the address of the work's own page on this site, when it has one.
export interface Credit {
  title: string;
  role: string;
  company: string;
  director?: string;
  year: string;
  note?: string;
  page?: string;
}

export const television: Credit[] = [
  { title: "Queen Charlotte: A Bridgerton Story", role: "Coral (recurring)", company: "Netflix / Shondaland", director: "Tom Verica", year: "2023" },
  { title: "The Power", role: "Kimaya (recurring)", company: "Amazon Studios / Sister Pictures", director: "Shannon Murphy", year: "2023" },
  { title: "Moon Knight", role: "Pet Shop Owner", company: "Disney+ / Marvel Studios", director: "Mohamed Diab", year: "2022" },
];

export const film: Credit[] = [
  { title: "Desert Island", role: "Peyvand", company: "Baby Cow", director: "Joe Fraser", year: "2024" },
  { title: "Pirates", role: "Lisa", company: "Hillbilly Films", director: "Reggie Yates", year: "2021" },
  { title: "The Numbers", role: "Madame Mimi", company: "Ciao Handy", director: "Andrew Elias", year: "2019" },
  { title: "90 Minutes", role: "Naima", company: "El Capitan", director: "Simon Baker", year: "2019" },
  { title: "Anita & Me", role: "Mrs Kumar", company: "BBC / Grain Media", director: "John Drever", year: "2017" },
];

export const stage: Credit[] = [
  { title: "Scenes from a Climate Era", role: "C", company: "The Gate", director: "Atri Banerjee", year: "2025", note: "Best Production, Offies 2026" },
  { title: "A Thousand Splendid Suns", role: "Fariba / Nana / Doctor", company: "Birmingham Rep / Nottingham & Leeds Playhouse", director: "Roxana Silbert", year: "2025" },
  { title: "Lynn Faces", role: "Ali", company: "Laura Horton / New Diorama / TR Plymouth", director: "Jessica Daniels", year: "2024 to 2025", note: "UK tour" },
  { title: "Toto Kerblammo!", role: "Effy (lead)", company: "Unicorn Theatre", director: "Tim Crouch", year: "2024" },
  { title: "The Acts: Over the Moon", role: "Performer", company: "Barbican Theatre / CRIPtic Arts", director: "Jamie Hale", year: "2024", note: "Launchpad Artist" },
  { title: "On the Beach", role: "Alpha", company: "Spare Tyre", director: "Rebecca Manson Jones", year: "2024" },
  { title: "DUAL دوگانه", role: "Creator / Performer", company: "UK tour", director: "Nastazja Domaradzka", year: "2023", note: "Keep It Fringe Award 2023", page: "/work/dual/" },
  { title: "Pinocchio", role: "Pinocchio (title role)", company: "Unicorn Theatre", director: "Justin Audibert", year: "2022", note: "Adapted by Eve Leigh" },
  { title: "DUAL", role: "Creator / Performer", company: "Vault Festival", director: "Nastazja Somers", year: "2020", note: "Show of the Week Award", page: "/work/dual/" },
  { title: "Rich Kids: A History of Shopping Malls in Tehran", role: "Parivash", company: "Traverse Theatre / HOME Manchester", director: "Kirsty Housley & Javaad Alipoor", year: "2019", note: "Fringe First Award" },
  { title: "First Woman", role: "Baitu (lead)", company: "Traverse Theatre", director: "Finn den Hertog", year: "2019" },
  { title: "I Have a Mouth and I Will Scream", role: "Multi-role", company: "Joyous Gard / Vault Festival", director: "Rafaella Marcus", year: "2018", note: "People's Choice Award" },
];

export const puppetry: Credit[] = [
  { title: "Guy Fawkes Tesco Dissociation", role: "Phoebe Bridgers", company: "Kode Media", director: "Harv Frost", year: "2025", note: "Music video, Jasmine.4.t feat. Phoebe Bridgers" },
  { title: "The Three Billy Goats Gruff", role: "Troll", company: "Jacksons Lane", director: "Kaveh Rahnama", year: "2023" },
  { title: "Tosca & Swan Lake Encounters", role: "Aurora Vivace / Raven", company: "Royal Opera House", director: "Elgiva Field", year: "2022", note: "Immersive" },
  { title: "Raymond Briggs' Father Christmas", role: "Puppeteer", company: "Lyric Hammersmith", director: "Cameron Carver", year: "2021" },
  { title: "Peter & the Wolf", role: "Wolf", company: "Goblin Theatre", director: "Matt Borgatti", year: "2018", note: "UK tour" },
  { title: "Emily Rising", role: "Emily (lead)", company: "Little Angel Theatre / Goblin Theatre", director: "Oliver Hymans", year: "2016", note: "By Dan Rebellato" },
];

export const immersive: Credit[] = [
  { title: "Apolune: Systems Normal", role: "Performer and co-creator", company: "Bow Arts / CRIPtic Arts / Artsadmin", year: "2025", note: "Sold-out showings at the Barbican Pit", page: "/work/apolune-systems-normal/" },
  { title: "Project Fabulosa", role: "Performer", company: "Chronic Insanity", director: "Joe Strickland", year: "2025" },
  { title: "Do My Eyes Look Small in This? / WeRNotVirus", role: "Nur", company: "Moongate Productions / Omnibus Theatre", director: "Anthony Lau", year: "2020" },
];

export const sections = [
  { id: "screen", label: "Screen", groups: [{ label: "Television", credits: television }, { label: "Film", credits: film }] },
  { id: "stage", label: "Stage", groups: [{ label: "", credits: stage }] },
  { id: "puppetry", label: "Puppetry", groups: [{ label: "", credits: puppetry }] },
  { id: "immersive", label: "Immersive and digital", groups: [{ label: "", credits: immersive }] },
];
