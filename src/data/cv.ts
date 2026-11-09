// Everything on the CV page (/cv). Edit the text here -- the page updates
// itself.
//
// Anything in (brackets) is a placeholder: replace it with the real info,
// or delete the line.

export const cv = {
    name: "Balan Liviu Marius",
    // The two giant lines at the top; the second one sits on the waterline.
    bigName: ["Balan", "Liviu"],
    headline: "UX & visual designer",
    location: "Based in Belgium · from Romania",
    availability: "Looking for an internship",
    // Small line under the availability tag. Empty ("") = hidden.
    availableFrom: "Feb 2027",
    // Stickers slapped on the sheet (colour: "pink" | "mint" | "white").
    // Empty list = no stickers, e.g. { text: "Romania → Belgium", color: "mint" }
    stickers: [] as { text: string; color: "pink" | "mint" | "white" }[],
    // The main "about me" text, shown big right under the header.
    // Wrap words in **double stars** to give them the mint highlight.
    profile:
        "Hi! I'm a final-year Digital Design & Development student at Howest University in Kortrijk, Belgium, focusing on **experience design and visual design**. I love bringing things to life with motion in After Effects, and integrating 3D work using Blender.",

    // My photo: a cut-out PNG with the white edge baked in. Put the image
    // in src/assets/cv/ and write its file name here. Leave empty ("") for
    // no photo.
    photo: "cv-photo.png",
    photoAlt: "Liviu",

    // The downloadable PDF, made from this page by `npm run cv:pdf`
    // (run it again after changing anything here). Leave empty ("") to
    // show a "Save as PDF" button instead.
    pdf: "cv/Balan-Liviu-CV.pdf",

    // Public contact details (shown on the website).
    contact: [
        { label: "Email", value: "liviubalan11@yahoo.com", href: "mailto:liviubalan11@yahoo.com" },
        { label: "LinkedIn", value: "in/liviu-balan", href: "https://www.linkedin.com/in/liviu-balan-231700393/" },
        { label: "GitHub", value: "liviubalan114", href: "https://github.com/liviubalan114" },
    ],

    // Private details: NOT shown on the public website unless you set
    // showPrivate to true. Put them in the PDF you send to companies instead.
    showPrivate: false,
    // The details themselves live in src/data/cv-private.ts, which is not
    // committed to git. Without that file this list is just empty.
    privateDetails: Object.values(
        import.meta.glob<{ privateDetails: { label: string; value: string }[] }>(
            "./cv-private.ts",
            { eager: true },
        ),
    ).flatMap((m) => m.privateDetails),

    // Keep each job to one or two lines (like a summary), so the CV
    // still fits on one A4 page with room to breathe.
    experience: [
        {
            period: "2021–2024",
            title: "Volunteer Intern",
            place: "The Animation Incubator · NGO",
            note: "",
            points: [
                "Designed wireframes for the website redesign and helped run in‑person animation workshops, from supporting the trainers to leading the icebreakers.",
            ],
        },
        {
            // 11th–12th grade.
            period: "2022–2024",
            title: "Children's Party Animator",
            place: "Dizemaneope · Berceni",
            note: "",
            points: [
                "Planned and led creative activities for groups of children of all ages, and kept parents and the team in the loop.",
            ],
        },
        {
            period: "2021",
            title: "Festival Volunteer",
            place: "Film and community festivals",
            note: "",
            points: [
                "Reception, registration and visitor info in a busy public setting, and helping out at the Q&As after screenings.",
            ],
        },
    ],

    education: [
        {
            period: "Sep 2024–present",
            title: "Bachelor's degree in Digital Design & Development",
            place: "Howest University of Applied Sciences · Kortrijk, Belgium",
            note: "Expected graduation: June 2027",
            points: [] as string[],
        },
        {
            period: "2016–2024",
            title: "'Nicolae Tonitza' Fine Arts High School",
            place: "Romania · middle school + high school",
            note: "Specialisation: Textile Design",
            points: [] as string[],
        },
    ],

    // A few projects to look at, so the portfolio is one click away even
    // from the PDF. `path` is the page on the site (balanliviu.be/...).
    portfolio: {
        site: "balanliviu.be",
        href: "https://balanliviu.be",
        projects: [
            { title: "You Are a Beast", what: "UX, visual & web", path: "projects/you-are-a-beast" },
            { title: "MemoMe", what: "UX & visual design", path: "projects/memome" },
            { title: "A Little Magic Lights Up the Sky", what: "3D & motion", path: "projects/a-little-magic-lights-up-the-sky" },
        ],
    },

    // Awards, competitions, exhibitions... Empty list = section hidden.
    // e.g. { tag: "2nd place", title: "Competition name", meta: "Category · 2025" }
    highlights: [] as { tag: string; title: string; meta: string }[],

    // Skills, grouped (shared with classmates' Devine curriculum).
    skillGroups: [
        {
            label: "Visual design",
            items: ["Visual identity", "Typography", "Visual hierarchy", "Illustration", "Photo editing", "Motion design", "3D modelling", "Textile design"],
        },
        {
            label: "UX",
            items: ["User research", "Problem framing", "Information architecture", "Prototyping", "Usability testing", "Accessibility", "Data analysis", "More-than-human design"],
        },
        {
            label: "Development",
            items: ["Responsive design", "Interaction design", "Front-end development", "Creative coding", "Web animation"],
        },
        {
            label: "Soft skills",
            items: ["Communication", "Storytelling", "Critical thinking", "Collaboration", "Presenting", "Attention to detail", "Punctuality"],
        },
    ],

    toolGroups: [
        {
            label: "Design",
            items: ["Figma", "Photoshop", "Illustrator", "After Effects", "Blender"],
        },
        {
            label: "Development",
            items: ["HTML/CSS", "JavaScript", "TypeScript", "React", "Astro", "Vite", "PHP", "SQL", "Git & GitHub", "GSAP", "ml5.js", "Arduino", "ESP32"],
        },
        {
            label: "UX & workflow",
            items: ["FigJam", "Miro", "Jotform", "Microsoft Office", "Google Workspace"],
        },
    ],

    // `level` is the short label under each glass tube. The tube fills
    // from it (Native, Fluent, Advanced, Intermediate, Basic or A1–C2), or
    // set `fill` (0–100) yourself.
    languages: [
        { name: "Romanian", level: "Native" },
        { name: "English", level: "Fluent" },
        { name: "French", level: "Intermediate", fill: 40 },
        { name: "Dutch", level: "Beginner", fill: 18 },
    ] as { name: string; level: string; fill?: number }[],

    // Empty list = section hidden, e.g. ["Animation", "Sketching"].
    interests: [] as string[],

    // Empty = section hidden.
    personality: "",
};
