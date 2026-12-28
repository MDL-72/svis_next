export type Story = {
  id: string;
  date: string;
  title: string;
  type: string;
  category: string;
  summary: string;
  href: string;
  img: string | null;
  detail: string;
  // Source-only updates already appear as summaries on the archive.
  sourceOnly?: boolean;
};

export function storyDestination(story: Story) {
  return story.sourceOnly
    ? { href: story.href, external: true }
    : { href: `/news-and-events/${story.id}`, external: false };
}

export const stories: Story[] = [
  {
    date: "December 2026",
    type: "Community",
    title: "Celebrating our December birthday celebrants",
    summary:
      "SVIS recognizes members of its school community celebrating birthdays this month.",
    href: "https://www.facebook.com/photo/?fbid=1712568130654076",
    img: null,
    id: "1",
    sourceOnly: true,
    category: "Community",
    detail:
      "The December recognition is part of the school’s regular monthly birthday greetings. This month, SVIS celebrates Cher Riza and Melody.",
  },
  {
    date: "November 26, 2026",
    type: "Student leadership",
    title: "GPSOA Leadership Training 2026",
    summary:
      "SVIS students participated in the leadership training, connecting with peers and developing their leadership skills.",
    href: "https://www.facebook.com/photo.php?fbid=1691055989471957",
    img: "svis-leadership-event.jpg",
    id: "2",
    category: "Student life",
    detail:
      "The training was held at Treston International College on November 25, 2026, with the theme “Courage to Lead, Passion to Serve: Shaping GPSOA Future Leaders Today.” The school shared its update the following day.",
  },
  {
    date: "November 25, 2026",
    type: "Faculty achievement",
    title: "Congratulations to Heidee Mariz L. Idnay, LPT",
    summary:
      "SVIS celebrates her successful completion of the September 2026 Licensure Examination for Professional Teachers.",
    href: "https://www.facebook.com/photo/?fbid=1690084256235797",
    img: null,
    id: "3",
    category: "Achievements",
    detail:
      "Ms. Idnay passed the September 2026 Licensure Examination for Professional Teachers. She holds a Bachelor of Secondary Education, major in Social Science, as well as a degree in Business Management.",
  },
  {
    date: "October 2026",
    type: "Student activities",
    title: "Educational Tour 2026",
    summary:
      "Explore photographs from the school’s educational tour in the official SVIS album.",
    href: "https://www.facebook.com/media/set/?set=a.1637096298201260&type=3",
    img: null,
    id: "4",
    sourceOnly: true,
    category: "Student life",
    detail:
      "The October album documents students participating in an educational experience outside their regular classroom environment.",
  },
  {
    date: "September 2026",
    type: "Student activities",
    title: "Buwan ng Wika celebration",
    summary:
      "Students came together to celebrate Filipino language and culture through school activities and traditional clothing.",
    href: "https://www.facebook.com/media/set/?set=a.1632277592016464&type=3",
    img: "culture.webp",
    id: "5",
    category: "Student life",
    detail:
      "The school community marked Buwan ng Wika in September 2026. The photographs capture students in traditional Filipino clothing as part of the celebration.",
  },
  {
    date: "March 2026",
    type: "School events",
    title: "Gala Night 2026",
    summary:
      "SVIS shares moments from its Gala Night celebration, bringing together members of the school community.",
    href: "https://www.facebook.com/media/set/?set=a.1461213435789548&type=3",
    img: "gala.webp",
    id: "6",
    sourceOnly: true,
    category: "Events",
    detail:
      "The school shared its Gala Night photos in March 2026, documenting a celebration within the SVIS community.",
  },
];

export const academicLevels = [
  "Kindergarten",
  "Elementary",
  "Junior High School",
  "Senior High School",
  "Scholarship inquiry",
] as const;
export const contactEmail = "springofvirtue08@yahoo.com";
export const facebookUrl = "https://www.facebook.com/SVISofficial";
export const campusAddress =
  "Blk 25 Lot 1 Phase 2, Pinagsama Village, Western Bicutan, Taguig City";

export const extensionCampusAddress =
  "Blk 33 Lot 14 Phase 2, Pinagsama Village, Taguig City";
export const extensionCampusGrades = "Elementary to High School";
export const extensionCampusMap = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(extensionCampusAddress + ", Philippines")}`;
