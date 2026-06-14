const site_url =
  process.env.NEXT_PUBLIC_APP_URL || "https://the-portfolio-lac.vercel.app";

export const siteConfig = {
  name: "Bilel | Développeur FullStack",
  description:
    "Personal portfolio website showcasing my projects and skills as a full stack developer",
  url: site_url,
  ogImage: `${site_url}/_static/og-image.png`,
  links: {
    twitter: "https://x.com/Bilelkm06",
    github: "https://github.com/tehseen01/the-portfolio",
  },
  mailSupport: "tehseen.type@gmail.com",
};
