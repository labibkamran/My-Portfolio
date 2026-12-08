/*
  Home page Writing section: the latest post as the featured card and up to
  two more as cards, with a link to the full blog. Renders nothing until the
  first post is published.
*/
import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/section-heading";
import { FeaturedPost, PostCard } from "@/components/post-cards";
import { getAllPosts } from "@/lib/posts";
import { cn } from "@/lib/utils";

export async function LatestPosts() {
  const posts = await getAllPosts();
  if (!posts.length) return null;
  const [latest, ...rest] = posts;
  return (
    <Section id="writing" label="Writing" band>
      <SectionHeading
        icon={PenLine}
        label="Writing"
        title="Things I'm building and thinking about"
        description="Notes on tech, AI, business and life. I look at every problem three ways: how it's built, what it's worth, and who it changes."
      />
      <div className="flex flex-col gap-6">
        <FeaturedPost p={latest} />
        {rest.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {rest.slice(0, 2).map((p) => (
              <PostCard key={p.slug} p={p} />
            ))}
          </div>
        )}
      </div>
      <div className="mt-10 flex justify-center">
        <Link href="/blog" className={cn(buttonVariants({ variant: "secondary", size: "hero" }), "font-medium")}>
          Read all posts
          <ArrowRight className="size-4 text-subtle" strokeWidth={1.5} />
        </Link>
      </div>
    </Section>
  );
}
