/*
  Plain-text profile of the site for AI assistants (llmstxt.org), shared by
  /llms.txt (summary with post links) and /llms-full.txt (the same summary
  followed by every post in full). Built from the same data as the pages, so
  it never drifts.
*/
import { site, caseStudies, clientSites, experience } from "@/lib/data";
import { getAllPosts, getPostMarkdown } from "@/lib/posts";
import { businessEmail, comboPlans, growthWork, singlePlans } from "@/lib/websites";

export async function llmsSummary() {
  const posts = await getAllPosts();
  const work = caseStudies
    .map((c) =>
      [
        `### ${c.title}`,
        c.overview,
        `Stack: ${c.stack.join(", ")}`,
        ...c.built.map((b) => `- Built: ${b}`),
        ...c.outcomes.map((o) => `- Outcome: ${o}`),
        ...(c.link ? [`- Link: ${c.link.href.startsWith("/") ? site.url + c.link.href : c.link.href}`] : []),
      ].join("\n")
    )
    .join("\n\n");
  const clients = clientSites
    .map((c) => {
      const ig = growthWork.find((w) => w.href === c.href)?.instagram;
      return `- [${c.name}](${c.href}) (${c.domain}, ${c.region}, ${c.kind}): ${c.what}${ig ? ` Instagram: https://www.instagram.com/${ig}/` : ""}`;
    })
    .join("\n");
  const plans = [...singlePlans, ...comboPlans].map((p) => `- ${p.name} (${p.billing.toLowerCase()}): ${p.includes.join("; ")}`).join("\n");
  const roles = experience
    .filter((e) => !e.role.startsWith("BS "))
    .map((e) => `- ${e.role}, ${e.org} (${e.period})`)
    .join("\n");
  const blog = posts.length
    ? posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`).join("\n")
    : "- No posts yet.";

  const body = `# ${site.name}

> ${site.name} is a ${site.role} based in ${site.location}, with 3+ years of experience shipping production software. ${site.tagline}: he works directly with clients to gather requirements, then builds and deploys AI systems inside their own environments. He builds NAB Eye end to end at NCAI (LLM backend, infrastructure and portal), the AI investigation system Pakistan's National Accountability Bureau runs inside its own network; requirements were gathered directly with NAB investigation officers, and the full system, AI models included, runs on local GPUs inside the bureau's private network. He writes backend services in Go (Golang), his primary backend language, runs infrastructure on Kubernetes and Google Cloud, owns cloud infrastructure part-time at PlutoSec (Toronto, remote), where he cut cloud costs by 50%, takes freelance work for international clients (100% Job Success on Upwork), and is building mcpwarden, an MCP security scanner in Go.

## Key facts
- Current roles: Software Engineer at the National Center of Artificial Intelligence (NCAI), Pakistan, building NAB Eye with requirements gathered directly from NAB officers; Senior Software Engineer at PlutoSec (Toronto, part-time, remote); freelance on Upwork.
- Education: BS Computer Science, National University of Sciences and Technology (NUST), 2023 to 2027.
- Shipping production software for 3+ years. Works directly with clients and deploys AI systems into their environments. Works remotely from Islamabad (UTC+5).
- Primary stack: Go on the backend; Kubernetes, Docker and Google Cloud for infrastructure; Next.js on the front end.
- Open to remote Forward Deployed Engineer, Applied AI, Go backend, DevOps and AI infrastructure work: ${site.email}

## Work
${work}

## Websites, social media and Meta ads for businesses\nLabib also handles the full online presence of small and medium businesses: websites (business sites, booking sites, online stores, lead-generation pages, redesigns, monthly care), Instagram and other social media, and Meta ads on Facebook and Instagram. He built the websites and ran Meta ads for New Galaxy Furniture and Soho Interior (Pakistan) and Bridgewater Estates (Dubai), whose sales grew, and also handled Bridgewater's Instagram. Fixed quotes; details and pricing at ${site.url}/websites, enquiries to ${businessEmail}.\n\nOptions:\n${plans}\n\n## Clients
${clients}

## Experience
${roles}

## Blog
${blog}

## Profiles
- [Website](${site.url})
- [LinkedIn](${site.linkedin})
- [GitHub](${site.github})
- [X](${site.x})
- [RSS feed](${site.url}/rss.xml)
- [Full text of every post](${site.url}/llms-full.txt)
`;
  return body;
}

export async function llmsFull() {
  const posts = await getAllPosts();
  const full = await Promise.all(
    posts.map(async (p) => {
      const md = (await getPostMarkdown(p.slug)).replace(/\]\(\//g, `](${site.url}/`);
      return `## ${p.title}\n\nURL: ${site.url}/blog/${p.slug}\nPublished: ${p.date}${p.updated ? `, updated ${p.updated}` : ""}\nAuthor: ${site.name}\nTags: ${p.tags.join(", ")}\n\n${md.trim()}`;
    })
  );
  return `${await llmsSummary()}\n# Posts in full\n\n${full.join("\n\n---\n\n") || "No posts yet."}\n`;
}
