// Practical guides for parents. Every dated rule or amount must have a source.
// Do not add SVIS-specific fees, slots or requirements here without the school
// office confirming them first.
export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
};

export type Guide = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  reviewed: string; // ISO date
  sections: GuideSection[];
  sources: { label: string; href: string }[];
  next: { label: string; href: string };
};

export const guides: Guide[] = [
  {
    slug: "esc-grant-metro-manila-2027-2028",
    title: "ESC grant for Grade 7 in Metro Manila: what changes in SY 2027–2028",
    summary:
      "The government tuition subsidy for private Junior High School goes up for incoming Grade 7 grantees. Here is what it means for a family budget, and what to ask.",
    topic: "Financial assistance",
    reviewed: "2026-12-28",
    sections: [
      {
        heading: "The short version",
        paragraphs: [
          "Educational Service Contracting, or ESC, is a government subsidy that helps pay for Junior High School in participating private schools. In November 2026, the Department of Education announced the first increase in the grant since 2017. In Metro Manila, the yearly grant goes from ₱13,000 to ₱17,500.",
          "The new rate starts with incoming Grade 7 grantees in School Year 2027–2028. If your child is in Grade 6 now, this is the group the announcement is about.",
        ],
      },
      {
        heading: "Old and new amounts",
        table: {
          head: ["Where the school is", "Current yearly grant", "New yearly grant", "Increase"],
          rows: [
            ["Metro Manila", "₱13,000", "₱17,500", "₱4,500"],
            ["Highly urbanized cities outside Metro Manila", "₱11,000", "₱14,500", "₱3,500"],
            ["All other areas", "₱9,000", "₱12,000", "₱3,000"],
          ],
        },
        paragraphs: [
          "The amount depends on where the school is. A family that lives in a nearby province and enrolls in a Taguig school should ask the school which rate applies.",
        ],
      },
      {
        heading: "What the grant does not do",
        paragraphs: [
          "ESC is a subsidy, not a full scholarship. The Philippine News Agency reports that the subsidy can now cover about 34 to 50 percent of mandatory tuition and miscellaneous fees. The rest is still paid by the family, so plan for books, uniforms, transport, meals and projects as well.",
          "To compare schools fairly, do this simple calculation for each one: total school fees for the year, minus the confirmed grant, plus the expenses that are not on the fee sheet. The school with the lowest tuition is not always the one with the lowest total.",
        ],
      },
      {
        heading: "What about children who are already in Grades 7 to 10?",
        paragraphs: [
          "The announcement names incoming Grade 7 grantees from SY 2027–2028. Do not assume that a current grantee will move to the higher amount. Ask the school to confirm the rate for your child’s batch.",
          "Grants normally continue from one year level to the next while the learner stays enrolled in a participating school. If you are thinking about transferring, speak with both schools before you withdraw, so that you know whether the grant can follow your child and which papers are needed.",
        ],
      },
      {
        heading: "Questions to bring to any school",
        list: [
          "Do you participate in ESC, and how many Grade 7 slots do you expect for SY 2027–2028?",
          "When and how do we apply, and who decides on the applications?",
          "Which documents about the learner and the family income do you need?",
          "How is the grant shown on our statement of account?",
          "What could cause a learner to lose the grant later?",
          "If we do not receive a slot, what would we pay?",
        ],
      },
      {
        heading: "A sensible timeline",
        paragraphs: [
          "Slots are limited and schools set their own internal schedules, so ask early in the calendar year instead of waiting for the enrollment period. Prepare the documents while you wait. Pay a reservation or other fee only after you understand whether it is refundable if the grant is not approved.",
        ],
      },
    ],
    sources: [
      {
        label: "Philippine News Agency: Tuition subsidy hike for private JHS learners (November 2026)",
        href: "https://www.pna.gov.ph/article/tuition-subsidy-hike-for-private-jhs-learners-timely-relief-deped-chief",
      },
      { label: "PEAC, administrator of the ESC program", href: "https://peac.org.ph/" },
    ],
    next: { label: "See assistance programs at SVIS", href: "/scholarships" },
  },
  {
    slug: "strengthened-senior-high-school-curriculum",
    title: "Senior High School without strands: a parent’s guide to the new curriculum",
    summary:
      "STEM, ABM, HUMSS and GAS are no longer how Grade 11 is organized. Understand the two tracks, the five core subjects and how to choose electives.",
    topic: "Senior High School",
    reviewed: "2026-12-28",
    sections: [
      {
        heading: "What changed",
        paragraphs: [
          "Many parents still ask which strand their child should take. For new Grade 11 learners, that question has changed. DepEd directed all public and private senior high schools to use the Strengthened Senior High School Curriculum for incoming Grade 11 from School Year 2026–2027.",
          "Learners who were in Grade 12 during SY 2026–2027 stayed on the previous curriculum. This is why you may hear an older sibling talk about strands while a younger one talks about electives.",
        ],
      },
      {
        heading: "Before and after",
        table: {
          head: ["", "Previous program", "Strengthened program"],
          rows: [
            ["Tracks", "Four", "Two: Academic and Technical-Professional (TechPro)"],
            ["Core subjects", "15", "5"],
            ["Specialization", "Chosen strand, such as STEM or HUMSS", "Electives chosen within the track"],
          ],
        },
      },
      {
        heading: "The five core subjects",
        list: [
          "Effective Communication / Mabisang Komunikasyon",
          "Life and Career Skills",
          "General Mathematics",
          "General Science",
          "Pag-aaral ng Kasaysayan at Lipunang Pilipino",
        ],
        paragraphs: ["All learners take these, whichever track they choose. The difference between learners comes from their electives."],
      },
      {
        heading: "What the two tracks offer",
        paragraphs: [
          "In the Academic track, DepEd lists elective areas in arts, social sciences and humanities; business and entrepreneurship; science, technology, engineering and mathematics; sports, health and wellness; and field experience.",
          "In the TechPro track, electives follow industry areas such as information and communications technology, hospitality and tourism, construction, industrial technologies, agriculture, food innovation, creative arts and design, maritime, and human care.",
          "A school does not have to offer every elective. What it can offer depends on its teachers, facilities and number of learners. Always ask for the actual list for the coming school year.",
        ],
      },
      {
        heading: "How to help your child choose",
        paragraphs: [
          "Start from the likely next step, not from the subject your child finds easiest. If there is a college course in mind, look up its admission requirements and check which electives would prepare for it. If your child is undecided, choose electives that keep more than one option open.",
          "Then talk about how they like to work. A learner who enjoys making and fixing things may do very well in TechPro, and choosing it is not a sign of lower ability. Ask your child to describe an ordinary week in the job they imagine. The answer usually tells you more than a list of subjects.",
        ],
        list: [
          "Which courses or jobs is my child seriously considering?",
          "Which electives relate to them, and does this school offer those?",
          "Can electives be changed after the first term, and until when?",
          "How does the school arrange work immersion or field experience?",
        ],
      },
      {
        heading: "If you are using a voucher",
        paragraphs: [
          "The Senior High School Voucher Program has its own eligibility rules, and these were revised for SY 2026–2027. Confirm that the school participates, whether your child needs to apply or qualifies automatically, and what amount applies before you commit to fees.",
        ],
      },
    ],
    sources: [
      {
        label: "Manila Bulletin: DepEd to fully implement Strengthened SHS curriculum (March 2026)",
        href: "https://mb.com.ph/2026/03/02/deped-to-fully-implement-strengthened-shs-curriculum-in-sy-20262027",
      },
      {
        label: "GMA News: DepEd on the Strengthened SHS Curriculum and electives",
        href: "https://www.gmanetwork.com/news/topstories/nation/991769/senior-high-school-curriculum-deped/story/",
      },
      { label: "PEAC: Senior High School Voucher Program", href: "https://peac.org.ph/shsvp/" },
    ],
    next: { label: "Explore Senior High School at SVIS", href: "/academics#senior-high" },
  },
  {
    slug: "school-enrollment-documents-checklist",
    title: "Enrollment papers: what to prepare, and what to do if one is missing",
    summary:
      "Which records schools commonly ask for, what DepEd accepts when a PSA birth certificate is delayed, and how to avoid a second trip to the office.",
    topic: "Enrollment",
    reviewed: "2026-12-28",
    sections: [
      {
        heading: "Start with the learner’s situation",
        paragraphs: [
          "The right list depends on whether your child is starting school, moving up in the same school, transferring, or returning after a break. Tell the registrar which one applies before asking for requirements. It will save you from preparing papers you do not need.",
        ],
        table: {
          head: ["Situation", "Usually needed", "Ask about"],
          rows: [
            ["Entering school for the first time", "Birth certificate, enrollment form", "Age rule and any readiness check"],
            ["Transferring from another school", "Report card (SF9), birth certificate", "How the permanent record (SF10) will be sent"],
            ["Moving up in the same school", "Enrollment form, latest report card", "Any balance or missing record"],
            ["Returning after a break", "Last report card or a certificate of rating", "Placement and catch-up support"],
          ],
        },
      },
      {
        heading: "The birth certificate",
        paragraphs: [
          "Under the enrollment guidelines DepEd announced in June 2025, a learner’s PSA or NSO birth certificate only has to be submitted once for the whole of K to 12. The announcement was directed at public schools, and a private school may still ask to see a copy for its own file.",
          "Check the document as soon as you receive it. Compare the spelling of names, the birth date and the parents’ details with your child’s other records. Corrections can take months, so it is much better to discover a mistake in January than in the week of enrollment.",
        ],
      },
      {
        heading: "If the birth certificate is not ready",
        paragraphs: [
          "The same guidelines allow other documents for the time being, until October 31, with the birth certificate to follow once available. Examples given by DepEd include:",
        ],
        list: [
          "National ID or another government-issued ID",
          "PhilHealth ID or PWD ID",
          "Certificate of Live Birth",
          "Baptismal certificate",
          "Barangay certification",
          "Affidavit of undertaking signed by the parent or guardian",
        ],
      },
      {
        heading: "Who sends the school records?",
        paragraphs: [
          "Learners’ permanent records are meant to be transferred directly between schools. As a parent, your part is to give the new school the correct name and address of the previous one, and to ask the previous school whether anything is preventing release. Keep a copy of every report card at home, since it is the quickest way to show your child’s level while the official record is on its way.",
        ],
      },
      {
        heading: "Pack one folder",
        list: [
          "Originals in one plastic sleeve and photocopies in another",
          "Two or three recent ID photos with the learner’s name written on the back",
          "Contact numbers of both parents or the guardian",
          "Relevant health information, such as allergies, to be given privately",
          "A written list of your questions about fees and schedules",
        ],
        paragraphs: [
          "Show originals, but avoid leaving them unless the school requires it and gives you an acknowledgment. Do not send photos of IDs, grades or medical papers through public comments or to an account you have not verified.",
        ],
      },
      {
        heading: "Before you leave the office",
        paragraphs: [
          "Ask three things: is anything still missing, what is the deadline for it, and who will contact us? Write down the name of the person you spoke with. A two-minute conversation at the counter prevents most enrollment problems later.",
        ],
      },
    ],
    sources: [
      {
        label: "Manila Bulletin: DepEd simplifies enrollment, cuts costs for parents (June 2025)",
        href: "https://mb.com.ph/2025/06/14/deped-simplifies-enrollment-cuts-costs-for-parents",
      },
      {
        label: "GMA News: One-time submission of birth certificate for K to 12 (June 2025)",
        href: "https://www.gmanetwork.com/news/topstories/nation/949408/deped-submit-once-child-birth-certificate-entire-k-12/story",
      },
    ],
    next: { label: "Plan your admissions inquiry", href: "/admissions" },
  },
  {
    slug: "is-my-child-ready-for-kindergarten",
    title: "Is my child ready for Kindergarten? Age rules and everyday signs",
    summary:
      "How the October 31 age cut-off works, what readiness looks like at home, and simple ways to prepare without turning the house into a classroom.",
    topic: "Early years",
    reviewed: "2026-12-28",
    sections: [
      {
        heading: "First, the age rule",
        paragraphs: [
          "In June 2025, DepEd moved the Kindergarten age cut-off from August 31 to October 31. A child who turns five on or before October 31 of the school year can be enrolled. The change was introduced for SY 2025–2026 through DepEd Order No. 15, series of 2025.",
          "Children who turn five between November 1 and December 31 may also be considered if they finished a year in a recognized early childhood program, or if they pass the Early Childhood Development checklist. Private schools follow the same cut-off but may carry out their own readiness assessment. Ask the school to confirm the rule for the year you are enrolling.",
        ],
      },
      {
        heading: "A quick way to check",
        table: {
          head: ["Fifth birthday falls on", "What it generally means"],
          rows: [
            ["On or before October 31", "Meets the age cut-off"],
            ["November 1 to December 31", "May qualify with an early childhood program or the ECD checklist"],
            ["January 1 or later", "Usually waits for the next school year"],
          ],
        },
        paragraphs: [
          "Some schools also offer a program before the Kindergarten year and set their own age for it. If a school uses names such as Kindergarten I and II, ask which one corresponds to the DepEd Kindergarten year.",
        ],
      },
      {
        heading: "Readiness is more than knowing the alphabet",
        paragraphs: [
          "Parents often worry that a child cannot read yet. Reading is something Kindergarten helps to build. In the first weeks, everyday skills usually matter more, because they allow a child to feel safe and take part.",
        ],
        list: [
          "Says when they need the toilet, and manages with little help",
          "Can be apart from a parent for a few hours, even with some tears at first",
          "Follows a simple two-step instruction, such as “get your bag and sit down”",
          "Takes turns some of the time",
          "Tells an adult when something hurts or is wrong",
          "Opens their own lunch box and water bottle",
        ],
      },
      {
        heading: "Small habits that help",
        paragraphs: [
          "Read together for ten minutes a day, in Filipino, English or the language you use at home. Stop now and then and ask, “What do you think happens next?” Count real things: stairs, spoons, tricycles passing the gate. Let your child draw, cut and tear paper, since these strengthen the hands for writing.",
          "About a month before classes, move bedtime and breakfast closer to the school schedule. Practice the trip to school once. Let your child put on their own shoes, even if it takes longer. Those five minutes are preparation too.",
        ],
      },
      {
        heading: "If you are unsure",
        paragraphs: [
          "Children develop at different speeds, and missing one item on a list does not mean a child is not ready. Speak with the teacher about what you see at home. If you have concerns about speech, hearing, movement or behavior, talk to your pediatrician as well. Asking early gives everyone more time to help.",
          "Waiting a year can also be a good decision. Consider your child’s age, health and temperament, and not only what the neighbors’ children are doing.",
        ],
      },
      {
        heading: "Questions for a school visit",
        list: [
          "How many children are in a class, and how many adults are with them?",
          "What does a normal morning look like?",
          "How do you help a child who cries at drop-off?",
          "Who may pick up my child, and how do you check?",
          "How will you tell us about progress or problems?",
        ],
      },
    ],
    sources: [
      {
        label: "Manila Bulletin: DepEd extends Kindergarten age cut-off to October 31 (June 2025)",
        href: "https://mb.com.ph/2025/06/05/deped-extends-kindergarten-age-cut-off-to-october-31-starting-sy-20252026",
      },
      {
        label: "DepEd Order No. 15, s. 2025 (PDF)",
        href: "https://www.deped.gov.ph/wp-content/uploads/DO_s2025_015.pdf",
      },
    ],
    next: { label: "See Kindergarten at SVIS", href: "/academics#kindergarten" },
  },
];

export const getGuide = (slug: string) => guides.find((guide) => guide.slug === slug);
