import { useState } from "react";
import Container from "../components/Container";
import Section from "../components/Section";
import SEO from "../components/SEO";
import Reveal from "../components/Reveal";
import Card from "../components/Card";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";

import { blogPosts } from "../data/blogPosts";

export default function Blog() {
  const [topic, setTopic] = useState("All");
  const topics = ["All", ...new Set(blogPosts.map(post => post.category))];
  const results = blogPosts.filter(post => topic === "All" || post.category === topic);
  return (
    <div className="relative pt-12 min-h-screen">
      <SEO
        title="Blog | Websites, App Development & Design | SmartAppHub"
        description="Practical guides to business websites, mobile app development and graphic design for South African businesses, from SmartAppHub in Pretoria."
        canonical="https://smartapphub.co.za/blog"
      />

      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_30%,transparent_100%)]" />

      <Section>
        <Container>
          <Reveal>
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              Website, app and design guides
            </h1>
            <p className="mt-6 text-lg text-[var(--color-text-muted)] max-w-2xl">
              Practical guides to planning business websites, building mobile apps and preparing your brand for the web.
            </p>
          </Reveal>

          <div role="group" aria-label="Filter by topic" className="mt-8 flex flex-wrap gap-2">
            {topics.map(name => <button key={name} aria-pressed={topic === name} onClick={() => setTopic(name)}
              className="min-h-11 rounded-full border border-white/20 px-5 text-sm aria-pressed:bg-[var(--color-action)]">{name}</button>)}
          </div>
          <p role="status" className="sr-only">{results.length} guides</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {results.map((post, i) => (
              <Reveal key={post.slug} className={topic === "All" && i === 0 ? "md:col-span-2 rounded-3xl ring-1 ring-blue-400/60" : ""}>
                <Link to={`/blog/${post.slug}`}>
                  <Card hover className="h-full flex flex-col p-8">
                    <div className="flex items-center gap-4 text-xs text-[var(--color-accent)] font-bold tracking-widest uppercase">
                      <span>{topic === "All" && i === 0 && "Featured · "}{post.category}</span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-bold text-white group-hover:text-[var(--color-accent)] transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-4 text-[var(--color-text-muted)] line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-8 flex items-center justify-between">
                      <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--color-text-faint)]">
                        <span className="flex items-center gap-1.5"><Calendar size={14} /> {post.date}</span>
                        <span className="flex items-center gap-1.5"><User size={14} /> {post.author}</span>
                      </div>
                      <span className="text-[var(--color-accent)]">
                        <ArrowRight size={20} />
                      </span>
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
