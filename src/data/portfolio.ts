export const profile = {
  name: "Abderrazzak Elkhatabi",
  title: "Frontend Engineer",
  tagline: "I build accessible, pixel-perfect experiences for the web.",
};

export const socials = [
  {
    title: "GitHub",
    url: "https://github.com/alexdev-commits",
    icon: "github",
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/developerstack/",
    icon: "linkedin",
  },
  {
    title: "CodePen",
    url: "https://codepen.io/bElkhatabi7",
    icon: "codepen",
  },
  {
    title: "Instagram",
    url: "https://www.instagram.com/adev.end",
    icon: "instagram",
  },
  {
    title: "Goodreads",
    url: "https://www.goodreads.com/user/show/143480747-Abderrazzak-Elkhatabi",
    icon: "goodreads",
  },
] as const;

export const navSections = [
  { heading: "About", label: "About me" },
  { heading: "Experience", label: "Work experience" },
  { heading: "Projects", label: "Selected projects" },
  { heading: "Writing", label: "Blog posts", hideFromNav: true },
] as const;

export interface ExperienceLink {
  title: string;
  url: string;
}

export interface Experience {
  date: string;
  company: {
    name: string;
    link: string;
  };
  positions: string[];
  desc: string;
  tech: string[];
  links?: ExperienceLink[];
}

export const experiences: Experience[] = [
  {
    date: "2024 — Present",
    company: {
      name: "Klaviyo",
      link: "https://www.klaviyo.com",
    },
    positions: ["Senior Frontend Engineer, Accessibility"],
    desc: "Build and maintain critical components used to construct Klaviyo’s frontend, across the whole product. Work closely with cross-functional teams, including developers, designers, and product managers, to implement and advocate for best practices in web accessibility.",
    tech: ["JavaScript", "TypeScript", "React", "Storybook"],
  },
  {
    date: "2018 — 2024",
    company: {
      name: "Upstatement",
      link: "https://upstatement.com",
    },
    positions: ["Lead Engineer", "Senior Engineer", "Engineer"],
    desc: "Build, style, and ship high-quality websites, design systems, mobile apps, and digital experiences for a diverse array of projects for clients including Harvard Business School, Everytown for Gun Safety, Pratt Institute, Koala Health, Vanderbilt University, The 19th News, and more. Provide leadership within engineering department through close collaboration, knowledge shares, and spearheading the development of internal tools.",
    tech: [
      "JavaScript",
      "TypeScript",
      "HTML & SCSS",
      "React",
      "Next.js",
      "React Native",
      "WordPress",
      "Contentful",
      "Node.js",
      "PHP",
    ],
  },
  {
    date: "July — Dec 2017",
    company: {
      name: "Apple",
      link: "https://www.apple.com/apple-music/",
    },
    positions: ["UI Engineer Co-op"],
    desc: "Developed and styled interactive web apps for Apple Music, including the user interface of Apple Music’s embeddable web player widget for in-browser user authorization and full song playback.",
    tech: ["Ember", "SCSS", "JavaScript", "MusicKit.js"],
    links: [
      {
        title: "MusicKit.js",
        url: "https://developer.apple.com/documentation/musickitjs",
      },
      {
        title: "9to5Mac",
        url: "https://9to5mac.com/2018/06/03/apple-music-embeddable-web-player-listen-browser/",
      },
      {
        title: "The Verge",
        url: "https://www.theverge.com/2017/10/5/16433770/facebook-messenger-apple-music-bot-song-streaming",
      },
    ],
  },
  {
    date: "2016 — 2017",
    company: {
      name: "Scout Studio",
      link: "https://scout.camd.northeastern.edu/",
    },
    positions: ["Developer"],
    desc: "Collaborated with other student designers and engineers on pro-bono projects to create new brands, design systems, and websites for organizations in the community.",
    tech: ["Jekyll", "SCSS", "JavaScript", "WordPress"],
  },
  {
    date: "July — Dec 2016",
    company: {
      name: "Starry",
      link: "https://starry.com/",
    },
    positions: ["Software Engineer Co-op"],
    desc: "Worked with the UI team to engineer and improve major features of Starry’s customer-facing Android app.",
    tech: ["Cordova", "Backbone", "JavaScript", "CSS"],
    links: [
      {
        title: "Android App",
        url: "https://play.google.com/store/apps/details?id=com.starry.management&hl=en_US&gl=US",
      },
      {
        title: "ScreenTime 2.0",
        url: "https://starry.com/blog/product/whats-new-screentime-just-got-better-for-parents",
      },
    ],
  },
  {
    date: "July — Dec 2015",
    company: {
      name: "MullenLowe U.S.",
      link: "https://us.mullenlowe.com/",
    },
    positions: ["Creative Technologist Co-op"],
    desc: "Developed, maintained, and shipped production code for client websites. Clients included JetBlue, Lovesac, U.S. Cellular, U.S. Department of Defense, and more.",
    tech: ["HTML", "CSS", "JavaScript", "jQuery"],
  },
];

export interface Project {
  title: string;
  link: string;
  image: string;
  alt: string;
  desc: string;
  tech?: string[];
  github?: string;
  download?: string;
}

export const projects: Project[] = [
  {
    title: "Build a Spotify Connected App",
    link: "https://www.newline.co/courses/build-a-spotify-connected-app",
    image: "/images/projects/course-card.png",
    alt: "Build a Spotify Connected App Newline course marketing card",
    desc: "Video course that teaches how to build a web app with the Spotify Web API. Topics covered include the principles of REST APIs, user auth flows, Node, Express, React, Styled Components, and more.",
  },
  {
    title: "Spotify Profile",
    link: "https://spotify-profile.herokuapp.com/",
    image: "/images/projects/spotify-profile.png",
    alt: "Spotify Profile app homepage",
    desc: "Web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played tracks, and detailed audio information about each track. Create and save new playlists of recommended tracks based on your existing playlists and more.",
    tech: ["React", "Express", "Spotify API", "Heroku"],
    github: "https://github.com/alexdev-commits/spotify-profile",
  },
  {
    title: "Halcyon Theme",
    link: "https://halcyon-theme.netlify.app/",
    image: "/images/projects/halcyon.png",
    alt: "Halcyon Theme homepage hero with screenshot of VS Code editor",
    desc: "Minimal dark blue theme for VS Code, Sublime Text, Atom, iTerm, and more.",
    download:
      "https://marketplace.visualstudio.com/items?itemName=AbderrazzakElkhatabi.halcyon-vscode",
  },
  {
    title: "AbderrazzakElkhatabi.com (v4)",
    link: "https://v4.AbderrazzakElkhatabi.com/",
    image: "/images/projects/v4.png",
    alt: "AbderrazzakElkhatabi.com version 4 hero section",
    desc: "An old portfolio site built with Gatsby with 6k+ stars and 3k+ forks",
    tech: ["Gatsby", "Styled Components", "Netlify"],
    github: "https://github.com/alexdev-commits/v4",
  },
];

export interface Writing {
  title: string;
  date: string;
  url: string;
  image: {
    src: string;
    alt: string;
  };
}

export const writings: Writing[] = [
  {
    title: "Welcome to the AI Parade",
    date: "2026",
    url: "https://medium.com/@bElkhatabi7/welcome-to-the-ai-parade-765f79b00c30",
    image: {
      src: "/images/writing/ai-parade.png",
      alt: 'Welcome to Black Parade by My Chemical Romance text with "Black" changed to "AI"',
    },
  },
  {
    title: "5 Common Accessibility Pitfalls and How to Avoid Them",
    date: "2024",
    url: "https://klaviyo.tech/5-common-accessibility-pitfalls-and-how-to-avoid-them-e316dfc55ff0",
    image: {
      src: "/images/writing/a11y.png",
      alt: "Accessibility icon",
    },
  },
  {
    title: "Integrating Algolia Search with WordPress Multisite",
    date: "2020",
    url: "https://medium.com/stories-from-upstatement/integrating-algolia-search-with-wordpress-multisite-e2dea3ed449c",
    image: {
      src: "/images/writing/algolia-search.jpeg",
      alt: "Telescope",
    },
  },
  {
    title: "Building a Headless Mobile App CMS From Scratch",
    date: "2019",
    url: "https://medium.com/stories-from-upstatement/building-a-headless-mobile-app-cms-from-scratch-bab2d17744d9",
    image: {
      src: "/images/writing/headless.jpeg",
      alt: "Headless horseman",
    },
  },
];

export const oldSites = [
  {
    title: "v1",
    label: "version 1",
    url: "https://v1.AbderrazzakElkhatabi.com",
    image: "/images/old/v1.png",
  },
  {
    title: "v2",
    label: "version 2",
    url: "https://v2.AbderrazzakElkhatabi.com",
    image: "/images/old/v2.png",
  },
  {
    title: "v3",
    label: "version 3",
    url: "https://v3.AbderrazzakElkhatabi.com",
    image: "/images/old/v3.png",
  },
  {
    title: "v4",
    label: "version 4",
    url: "https://v4.AbderrazzakElkhatabi.com",
    image: "/images/old/v4.png",
  },
];
