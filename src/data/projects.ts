import type { ImageMetadata } from "astro";
import seventhImg from "../assets/7th.jpg";
import seventhElectricalImg from "../assets/7th_electrical.jpg";
import eighthElecImg from "../assets/8th_elec.jpg";
import eighthFurnImg from "../assets/8th_furn.jpg";
import cafeInstall1 from "../assets/all-day-cafe/install_1.jpg";
import cafeInstall2 from "../assets/all-day-cafe/install_2.jpg";
import cafeInstall3 from "../assets/all-day-cafe/install_3.jpg";
import cafeInstall4 from "../assets/all-day-cafe/install_4.jpg";
import corpInstall1 from "../assets/corp-workspace/install_1.jpg";
import corpInstall2 from "../assets/corp-workspace/install_2.jpg";
import corpInstall3 from "../assets/corp-workspace/install_3.jpg";
import corpInstall4 from "../assets/corp-workspace/install_4.jpg";
import edspacesInstall1 from "../assets/edspaces/install_1.jpg";
import edspacesInstall2 from "../assets/edspaces/install_2.jpg";
import edspacesInstall3 from "../assets/edspaces/install_3.jpg";
import edspacesInstall4 from "../assets/edspaces/install_4.jpg";
import elecDiagramImg from "../assets/elec_diagram.jpg";
import elecDiagramBImg from "../assets/elec_diagram_b.jpg";
import elevationsImg from "../assets/elevations.jpg";
import k12Install1 from "../assets/k12/install_1.jpg";
import k12Install2 from "../assets/k12/install_2.jpg";
import k12Install3 from "../assets/k12/install_3.jpg";
import k12Install4 from "../assets/k12/install_4.jpg";
import k12Install5 from "../assets/k12/install_5.jpg";
import makerspaceImg from "../assets/makerspace.jpg";
import prelimFpImg from "../assets/prelim_fp.jpg";
import refinedImg from "../assets/refined.jpg";
import researchImg from "../assets/research.jpg";
import techInstall1 from "../assets/tech-hq/install_1.jpg";
import techInstall2 from "../assets/tech-hq/install_2.jpg";

import typAImg from "../assets/typ_a.jpg";
import typAElecImg from "../assets/typ_a_elec.jpg";
import typBImg from "../assets/typ_b.jpg";
import typBElecImg from "../assets/typ_b_elec.jpg";
import typicalsImg from "../assets/typicals.jpg";

export interface VisualBlock {
  title?: string;
  items: {
    src: ImageMetadata;
    alt: string;
    caption?: string;
  }[];
}

export interface SectionVisuals {
  title?: string;
  blocks: VisualBlock[];
}

export interface ProjectData {
  title: string;
  installPhotos?: { src: ImageMetadata; alt: string }[];
  externalLink?: {
    url: string;
    text: string;
  };
  details: string[];
  conditionsOfSuccess: string[];
  involvement: string[];
  credits?: string[];
  quote?: {
    text: string;
    author: string;
  };
  visuals: SectionVisuals[];
}

export const projects: ProjectData[] = [
  {
    title: "Corporate Workspace",
    details: [
      "2024",
      "Furniture Budget: $350k",
      "7,725 SQ FT",
      "Timeline: 6 months (Concept to Install)",
      "Software: CET Designer, PowerPoint, Miro",
    ],
    conditionsOfSuccess: [
      "Create a space with a User First Mindset; maximize windows, equitable stations, sense of belonging, place, and security for members and visitors.",
      "Integrate informal meeting and collaboration zones for small and large groups, with tech and whiteboard enabled spaces.",
      "Progressive design showcasing mixed materials, low panel heights, and laying materials for visual interest and privacy. Most importantly, a kit of parts strategy for easy Day 2 adds and facilities management.",
    ],
    involvement: [
      "Leadership: Lead designer overseeing and guiding two design interns on a 7,000 square foot workspace refresh. Led all aspects of the design process from programming and conceptual design through being onsite for installation.",
      "Supported design interns in presentations and material selection.",
    ],
    quote: {
      author: "VP of Design",
      text: "This looks like an architecture renovation, not just furniture. The color palette is so aesthetically pleasing, and the natural light access makes it much brighter in here.",
    },
    installPhotos: [
      { src: corpInstall1, alt: "Pinwheel workstation installation" },
      { src: corpInstall2, alt: "Bench workstation installation" },
      { src: corpInstall3, alt: "Workstation privacy shroud installation" },
      { src: corpInstall4, alt: "Additional workstation installation view" },
    ],
    visuals: [
      {
        blocks: [
          {
            items: [
              {
                src: researchImg,
                alt: "View of modern office workspace install with varied seating arrangements including workstations and a round meeting table",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "All Day Cafe",
    details: [
      "2023",
      "Furniture Budget: $125k",
      "3,000 SQ FT",
      "Timeline: 5 months (Concept to Install)",
      "Software: CET Designer, PowerPoint, Miro",
    ],
    conditionsOfSuccess: [
      "Create a space that facilitates logistics of customer visits and is suitable for hosting medium to large groups.",
      "Create a space that serves employees both for focus and collaboration.",
      "Provide a floor plate design that showcases visual brand language for the sales team to tell key stories about product during tours.",
    ],
    involvement: [
      "Design: Interviews with employees to understand use case and existing pain points. Calculate minimum seating needs, on-site observation study of wayfinding, circulation, and utilization.",
      "Color palette collaboration​, iterate on product mix and applications, and provide technical expertise on power accessories.",
      "Leadership: Develop workbook standard for campus projects and presentation format for leadership review and sign-off. Lead presenter at Schematic Design, and Design Development phases.",
      "Final review of installation drawings and BOM order.",
    ],
    installPhotos: [
      { src: cafeInstall1, alt: "Cafe seating installation" },
      { src: cafeInstall2, alt: "Lounge seating installation" },
      { src: cafeInstall3, alt: "Cafe window seating view" },
      { src: cafeInstall4, alt: "Cafe exterior view" },
    ],
    visuals: [
      {
        blocks: [
          {
            items: [
              {
                src: prelimFpImg,
                alt: "Bright cafe setting with wooden tables, vibrant seating, and warm lighting near a window",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "K-12 Virtual School",
    externalLink: {
      url: "https://vr.yulio.com/VqfwGJVtt3",
      text: "Virtual Tour LINK",
    },
    details: [
      "2023",
      "~15,000 SQ FT",
      "Timeline: 9 months (Concept to Publish)",
      "Software: CET Designer, PowerPoint, Miro, Yulio",
    ],
    conditionsOfSuccess: [
      "Bring to life thoughtful and creatively designed education applications in a 3D virtual school.",
      "Showcase a blend of products designed for success in the education sector, with appropriately sized furniture for different ages ranging from K-12 grade.",
      "Virtual school should be designed with studies on color, psychological and social needs, and education specific trends.",
    ],
    involvement: [
      "Design: focus on space planning, circulation, technical specification of product.",
      "Leadership: time management, cross-functional team coordination, research review, provide feedback to rendering partner.",
    ],
    credits: [
      "Final 3D rendering and hosting by Kisp",
      "Architecture inspired by Hamilton Elementary School (LEGAT ARCHITECTS)",
    ],
    installPhotos: [
      { src: k12Install1, alt: "K-12 Knowledge Center installation" },
      { src: k12Install2, alt: "K-12 High Impact Common area installation" },
      { src: k12Install3, alt: "K-12 Elementary classroom installation" },
      { src: k12Install4, alt: "K-12 Makerspace installation" },
      { src: k12Install5, alt: "K-12 Breakout area installation" },
    ],
    visuals: [
      {
        title: "Process",
        blocks: [
          {
            items: [
              {
                src: typicalsImg,
                alt: "Miro board showing gathered research content with reference images for a virtual school design",
                caption: "Research Content Gathered in Miro",
              },
            ],
          },
          {
            items: [
              {
                src: refinedImg,
                alt: "Architectural floor plate study with preliminary layout for different school zones",
                caption: "Architecture | Floor Plate Study",
              },
            ],
          },
          {
            items: [
              {
                src: makerspaceImg,
                alt: "3D rendering of preliminary furniture layout for a school makerspace with movable tables and stools",
                caption: "Preliminary Furniture Applications",
              },
            ],
          },
          {
            items: [
              {
                src: seventhImg,
                alt: "Refined 3D furniture layout showing student desks arranged in collaborative clusters",
                caption: "Refined Furniture Applications",
              },
            ],
          },
          {
            items: [
              {
                src: seventhElectricalImg,
                alt: "Markup providing feedback on furniture, fixtures, and equipment selections for the virtual school",
                caption: "FF&E Feedback",
              },
            ],
          },
        ],
      },
      {
        title: "Final Product",
        blocks: [
          {
            items: [
              {
                src: typAElecImg,
                alt: "Final polished 3D rendering of a vibrant modern classroom setup with flexible furniture",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "EdSpaces Booth",
    externalLink: {
      url: "https://www.linkedin.com/posts/thehoncompany_honcompany-edspaces-classroomfurniture-ugcPost-7258140063799066624-HTlU?utm_source=share&utm_medium=member_desktop",
      text: "EdSpaces Video Post",
    },
    details: [
      "2023",
      "~1,500 SQ FT",
      "Timeline: 6 months",
      "Software: CET Designer",
    ],
    conditionsOfSuccess: [
      "Create exciting, inspiring Premier sponsor booth for EdSpaces trade show.",
      "Highlight The HON Company as a thought leader in the K-12 Education sector.",
      "Design product applications and color palette for classroom and administrative spaces.",
    ],
    involvement: [
      "Design: concept collaboration, finish application, technical specifications, renderings, install drawings.",
      "Leadership: cross-functional team coordination, timeline management, installation coordination.",
    ],
    installPhotos: [
      { src: edspacesInstall1, alt: "EdSpaces trade show booth installation" },
      { src: edspacesInstall2, alt: "EdSpaces booth aerial view" },
      { src: edspacesInstall3, alt: "EdSpaces signage and branding" },
      { src: edspacesInstall4, alt: "EdSpaces furniture installation" },
    ],
    visuals: [
      {
        title: "Install Drawings",
        blocks: [
          {
            items: [
              {
                src: elecDiagramImg,
                alt: "Detailed installation drawings for EdSpaces trade show booth showing partition and furniture placement",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Financial Tech HQ",
    details: [
      "2016",
      "Furniture Budget: $3M",
      "Five Floors",
      "101,000 SQ FT",
      "Timeline: 18 months (Design Development to Install)",
      "Software: AutoCAD, 2020 Worksheet, 2020 Visual Impressions, Excel",
    ],
    conditionsOfSuccess: [
      "Create a winning response to open bid RFP for a Financial Tech company relocating their headquarters to Atlanta, GA.",
      "Incorporate complex electrical requirements, custom brand color, and mixed material elements of design.",
      "Successfully complete each phase of design on time and on budget.",
    ],
    involvement: [
      "Sole furniture designer who owned the design work for an awarded large multi-floor RFP. Completed the design work for Mock-ups and full floor installation plans. Collaborated with a dealer seller and Architect firm throughout the process as a small team of 3.",
      "Managed coordination between internal product teams, custom product team, and external parties to meet and exceed high expectations of the client.",
    ],
    quote: {
      author: "Dealer",
      text: "Harmony with HON Design – we have had too many revisions to count with this project. Her patience and understanding is appreciated more than words can ever communicate.",
    },
    installPhotos: [
      {
        src: techInstall1,
        alt: "Financial Tech HQ typical workstation installation",
      },
      { src: techInstall2, alt: "Financial Tech HQ office installation view" },
    ],
    visuals: [
      {
        title: "Technical Drawings",
        blocks: [
          {
            title: "7th Floor",
            items: [
              {
                src: typAImg,
                alt: "Detailed technical furniture floor plan layout for the 7th floor of a corporate office",
              },
              {
                src: elevationsImg,
                alt: "Architectural elevation drawings showing dimensions and placement for office partitions and furniture",
              },
            ],
          },
          {
            items: [
              {
                src: typBElecImg,
                alt: "Electrical specification drawing for Typical A workstation showing power and data distribution routing",
                caption: "Typical A Electrical Specs",
              },
              {
                src: elecDiagramBImg,
                alt: "Diagram illustrating the electrical routing and connections for a multi-station office layout",
                caption: "Typical A Electrical Elevation",
              },
            ],
          },
          {
            items: [
              {
                src: typBImg,
                alt: "Technical drawings detailing furniture specifications and panel elevations for a workstation typical",
                caption: "Typical A Furniture Specs & Panel Elevations",
              },
            ],
          },
          {
            items: [
              {
                src: eighthFurnImg,
                alt: "Detailed architectural blueprint of the 8th floor furniture plan, featuring rows of cubicles and private offices",
                caption: "8th Floor Furniture Plan",
              },
              {
                src: eighthElecImg,
                alt: "Electrical schematic plan for the 8th floor, illustrating power distribution for the workstation layout",
                caption: "8th Floor Electrical Plan",
              },
            ],
          },
        ],
      },
    ],
  },
];
