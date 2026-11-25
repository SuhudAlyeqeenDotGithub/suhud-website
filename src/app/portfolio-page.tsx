"use client";

import AIAssistant from "@/Al_Yeqeen_Bot_Assistant/AIAssistant";
import {
  Award,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  automationWork,
  caseStudy,
  education,
  experience,
  otherProjects,
  recognition,
  saasProjects,
  skillGroups,
  socialLinks,
} from "@/data/portfolio-content";

interface ContactForm {
  name: string;
  senderEmail: string;
  message: string;
}

const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const sectionHeading = "text-3xl font-bold tracking-normal sm:text-4xl";
const surface = "bg-white dark:bg-gray-900";
const mutedText = "text-gray-600 dark:text-gray-400";

export default function PortfolioPage() {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    senderEmail: "",
    message: "",
  });
  const [contactStatus, setContactStatus] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.5] },
    );

    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    setContactStatus("");
    try {
      const response = await fetch("/api/contactsuhudayodejiyekini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.message || "Unable to send your message.");
      setContactStatus(result.message || "Message sent. Thank you.");
      setFormData({ name: "", senderEmail: "", message: "" });
    } catch {
      setContactStatus(
        "Your message could not be sent. Please try again or email me directly.",
      );
    } finally {
      setSending(false);
    }
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <div className="min-h-screen bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100">
      <AIAssistant />
      <nav className="fixed top-0 z-40 w-full border-b border-gray-200/80 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          <a
            href="#home"
            aria-label="Suhud Ayodeji Yekini, home"
            className="h-10 w-24"
          >
            <Image
              src={
                theme === "dark" ? "/whitesuhudlogo.png" : "/tealsuhudlogo.png"
              }
              alt="Suhud"
              width={120}
              height={50}
              className="h-full w-full object-contain object-left"
            />
          </a>
          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-current={
                  activeSection === item.id ? "location" : undefined
                }
                className={`rounded-md px-3 py-2 text-sm transition-colors ${activeSection === item.id ? "bg-[#0097a7] text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              className="ml-2 rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle colour theme"
            >
              {mounted &&
                (theme === "dark" ? <Sun size={19} /> : <Moon size={19} />)}
            </button>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle colour theme"
            >
              {mounted &&
                (theme === "dark" ? <Sun size={19} /> : <Moon size={19} />)}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="border-t border-gray-200 bg-white px-4 py-2 dark:border-gray-800 dark:bg-gray-950 lg:hidden">
            {navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full rounded-md px-3 py-3 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      <main>
        <section id="home" className="scroll-mt-20 px-4 pb-20 pt-32 sm:pt-40">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="order-2 text-center lg:order-1 lg:text-left">
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-[#00838f] dark:text-[#35c2ca]">
                Software &amp; Data Systems Engineer
              </p>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-normal sm:text-5xl lg:text-6xl">
                Building software systems that solve real-world problems.
              </h1>
              <p className={`mt-6 max-w-2xl text-lg leading-8 ${mutedText}`}>
                I build full-stack applications, backend systems and data-driven
                solutions. From designing APIs and data models to developing
                complete applications and automating complex workflows, I enjoy
                turning challenging problems into practical, reliable software.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0097a7] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#00838f]"
                >
                  Explore Projects <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="rounded-md border border-gray-300 px-5 py-3 font-semibold transition-colors hover:border-[#0097a7] hover:text-[#00838f] dark:border-gray-700 dark:hover:text-[#35c2ca]"
                >
                  Get in Touch
                </button>
              </div>
              <p
                className={`mt-6 flex items-center justify-center gap-2 text-sm lg:justify-start ${mutedText}`}
              >
                <MapPin size={16} className="text-[#0097a7]" /> London, UK
              </p>
            </div>
            <div className="order-1 mx-auto w-full max-w-sm lg:order-2">
              <div className="relative mx-auto aspect-[4/5] max-h-[440px] overflow-hidden rounded-2xl border border-[#0097a7]/30 bg-[#0097a7]/10">
                <Image
                  src="/suhudimage.jpeg"
                  alt="Suhud Ayodeji Yekini"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 380px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-950/80 to-transparent px-6 pb-5 pt-20 text-white">
                  <p className="text-lg font-semibold">Suhud Ayodeji Yekini</p>
                  <p className="mt-1 text-sm text-white/80">
                    Software &amp; Data Systems Engineer
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-20 bg-gray-50 px-4 py-20 dark:bg-gray-900/70"
        >
          <div className="mx-auto max-w-4xl">
            <SectionTitle eyebrow="Approach" title="About" />
            <div
              className={`${surface} mt-8 rounded-lg border border-gray-200 p-6 shadow-sm dark:border-gray-800 sm:p-9`}
            >
              <p className="text-lg leading-8 text-gray-700 dark:text-gray-300">
                I&apos;m a Software &amp; Data Systems Engineer based in London,
                interested in building applications and systems that make
                complex processes simpler and more effective.
              </p>
              <p className="mt-5 leading-7 text-gray-700 dark:text-gray-300">
                My experience spans full-stack development, backend engineering,
                data processing and automation. I&apos;ve worked on operational
                analytics systems in a professional environment while
                independently developing SaaS products involving multi-tenancy,
                authentication, permissions, database modelling and application
                architecture.
              </p>
              <p className="mt-5 leading-7 text-gray-700 dark:text-gray-300">
                I enjoy tackling unfamiliar technical challenges, understanding
                how systems work beneath the surface and continuously improving
                the way I approach engineering. Good engineering is not just
                about writing code; it&apos;s about understanding the problem,
                making thoughtful decisions and building solutions that are
                reliable, maintainable and useful.
              </p>
              <p className="mt-8 border-l-4 border-[#0097a7] pl-4 text-lg font-semibold text-[#007c88] dark:text-[#55cbd1]">
                Evolving through Technology, Code, Motivation and Fitness.
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-20 px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="Engineering toolkit"
              title="Technical Skills"
            />
            <div className="mt-10 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
              {skillGroups.map((group) => (
                <div
                  key={group.name}
                  className="grid gap-3 py-5 sm:grid-cols-[220px_1fr] sm:gap-8"
                >
                  <h3 className="font-semibold">{group.name}</h3>
                  <p className="leading-7 text-gray-600 dark:text-gray-300">
                    {group.skills.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-20 bg-gray-50 px-4 py-20 dark:bg-gray-900/70"
        >
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="Selected engineering work"
              title="Projects"
            />
            <div className="mt-12">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-normal text-[#00838f] dark:text-[#55cbd1]">
                    Main SaaS Projects
                  </p>
                  <h3 className="mt-1 text-2xl font-bold">
                    Products in development
                  </h3>
                </div>
                <span className={`text-sm ${mutedText}`}>
                  Active personal projects
                </span>
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                {saasProjects.map((project) => (
                  <article
                    key={project.name}
                    className={`${surface} flex flex-col rounded-lg border border-gray-200 p-6 shadow-sm dark:border-gray-800 sm:p-8`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#00838f] dark:text-[#55cbd1]">
                          {project.type}
                        </p>
                        <h4 className="mt-1 text-2xl font-bold">
                          {project.name}
                        </h4>
                      </div>
                      <span className="rounded-full border border-[#0097a7]/30 bg-[#0097a7]/10 px-3 py-1 text-xs font-semibold text-[#007c88] dark:text-[#71d7dc]">
                        In development
                      </span>
                    </div>
                    <p className={`mt-4 leading-7 ${mutedText}`}>
                      {project.description}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span className="text-[#0097a7]">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-normal text-gray-500 dark:text-gray-400">
                      Technologies
                    </p>
                    <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                      {project.technologies.join(" · ")}
                    </p>
                    <p className="mt-3 text-xs leading-5 text-gray-500 dark:text-gray-400">
                      {project.statusNote}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                      {project.repositories.map((repository) => (
                        <a
                          key={repository.label}
                          href={repository.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#007c88] hover:underline dark:text-[#55cbd1]"
                        >
                          <Github size={16} /> {repository.label} repository{" "}
                          <ExternalLink size={14} />
                        </a>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div
              id="case-study"
              className="mt-16 scroll-mt-24 border-t border-gray-200 pt-10 dark:border-gray-800"
            >
              <p className="text-sm font-semibold uppercase tracking-normal text-[#00838f] dark:text-[#55cbd1]">
                Professional Work
              </p>
              <div className="mt-5 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Principle Cleaning Services
                  </p>
                  <h3 className="mt-2 text-2xl font-bold">{caseStudy.title}</h3>
                  <p className={`mt-4 leading-7 ${mutedText}`}>
                    {caseStudy.summary}
                  </p>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-normal text-gray-500 dark:text-gray-400">
                    Technologies
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                    {caseStudy.technologies.join(" · ")}
                  </p>
                  <p className="mt-4 text-xs leading-5 text-gray-500 dark:text-gray-400">
                    Site and operational details are anonymised.
                  </p>
                </div>
                <div className="space-y-5">
                  {caseStudy.sections.map((item) => (
                    <div
                      key={item.title}
                      className="border-l-2 border-[#0097a7] pl-4"
                    >
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className={`mt-1 text-sm leading-6 ${mutedText}`}>
                        {item.description}
                      </p>
                    </div>
                  ))}
                  <div className="rounded-md bg-[#0097a7]/10 p-4 text-sm leading-6 text-gray-800 dark:text-gray-200">
                    {caseStudy.outcome}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-16 border-t border-gray-200 pt-10 dark:border-gray-800">
              <p className="text-sm font-semibold uppercase tracking-normal text-[#00838f] dark:text-[#55cbd1]">
                Other Projects
              </p>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {otherProjects.map((project) => (
                  <article
                    key={project.name}
                    className={`${surface} flex gap-4 rounded-lg border border-gray-200 p-5 dark:border-gray-800`}
                  >
                    {project.image && (
                      <Image
                        src={project.image}
                        alt=""
                        width={96}
                        height={80}
                        className="h-20 w-24 shrink-0 rounded-md bg-gray-100 object-cover dark:bg-gray-800"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-bold">{project.name}</h4>
                        <span className="text-xs text-gray-500">
                          {project.status}
                        </span>
                      </div>
                      <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
                        {project.description}
                      </p>
                      {project.technologies.length > 0 && (
                        <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                          {project.technologies.join(" · ")}
                        </p>
                      )}
                      {project.repository && (
                        <a
                          href={project.repository}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#007c88] hover:underline dark:text-[#55cbd1]"
                        >
                          <Github size={15} /> Repository{" "}
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-20 px-4 py-20">
          <div className="mx-auto max-w-5xl">
            <SectionTitle
              eyebrow="Professional experience"
              title="Principle Cleaning Services"
            />
            <div className="mt-10 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
              <div className="border-l-2 border-[#0097a7] pl-5">
                {experience.map((role) => (
                  <div key={role.title} className="mb-8 last:mb-0">
                    <p className="text-sm font-semibold text-[#007c88] dark:text-[#55cbd1]">
                      {role.period}
                    </p>
                    <h3 className="mt-1 text-lg font-bold">{role.title}</h3>
                    <p className={`mt-1 text-sm ${mutedText}`}>
                      {role.location}
                    </p>
                  </div>
                ))}
              </div>
              <div>
                <p className="leading-7 text-gray-700 dark:text-gray-300">
                  I work on operational analytics, data systems and automation
                  in a real business environment, supporting analysis of
                  cleaning activity and footfall across commercial office sites.
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-700 dark:text-gray-300">
                  {automationWork.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 text-[#0097a7]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#case-study"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#007c88] hover:underline dark:text-[#55cbd1]"
                >
                  Read the operational analytics case study{" "}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="education"
          className="scroll-mt-20 bg-gray-50 px-4 py-20 dark:bg-gray-900/70"
        >
          <div className="mx-auto max-w-5xl">
            <SectionTitle eyebrow="Education & recognition" title="Education" />
            <div className="mt-9 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
              <div
                className={`${surface} rounded-lg border border-gray-200 p-6 dark:border-gray-800`}
              >
                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="mt-1 shrink-0 text-[#0097a7]"
                    size={22}
                  />
                  <div>
                    <h3 className="text-lg font-bold">Newham College London</h3>
                    <p className={`mt-1 text-sm ${mutedText}`}>2020 – 2024</p>
                  </div>
                </div>
                <ul className="mt-5 space-y-3 border-t border-gray-200 pt-5 text-sm leading-6 dark:border-gray-800">
                  {education.map((item) => (
                    <li
                      key={item.name}
                      className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5"
                    >
                      <span>{item.name}</span>
                      <span className="row-span-2 text-right font-semibold">
                        {item.grade}
                      </span>
                      <span className={`text-xs ${mutedText}`}>
                        {item.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`${surface} rounded-lg border border-gray-200 p-6 dark:border-gray-800`}
              >
                <h3 className="font-bold">Leadership &amp; Recognition</h3>
                <div className="mt-4 space-y-4">
                  {recognition.map((item) => (
                    <div key={item.name} className="flex gap-3">
                      <Award
                        size={18}
                        className="mt-0.5 shrink-0 text-[#0097a7]"
                      />
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className={`mt-1 text-xs ${mutedText}`}>
                          {item.period}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href="/suhudayodejiyekinicv.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0097a7] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00838f]"
                >
                  <Download size={17} /> Download CV
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 px-4 py-20">
          <div className="mx-auto max-w-5xl">
            <SectionTitle eyebrow="Contact" title="Get in Touch" />
            <p
              className={`mx-auto mt-4 max-w-xl text-center leading-7 ${mutedText}`}
            >
              For engineering roles, project discussions or professional
              enquiries, send me a message or connect through my profiles.
            </p>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div
                className={`${surface} rounded-lg border border-gray-200 p-6 dark:border-gray-800 sm:p-8`}
              >
                <h3 className="text-lg font-bold">Send a Message</h3>
                <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={(event) =>
                        setFormData({ ...formData, name: event.target.value })
                      }
                      autoComplete="name"
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0097a7] focus:ring-2 focus:ring-[#0097a7]/20 dark:border-gray-700 dark:bg-gray-950"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="senderEmail"
                      required
                      value={formData.senderEmail}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          senderEmail: event.target.value,
                        })
                      }
                      autoComplete="email"
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0097a7] focus:ring-2 focus:ring-[#0097a7]/20 dark:border-gray-700 dark:bg-gray-950"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          message: event.target.value,
                        })
                      }
                      className="w-full resize-y rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0097a7] focus:ring-2 focus:ring-[#0097a7]/20 dark:border-gray-700 dark:bg-gray-950"
                    />
                  </div>
                  <p
                    className="min-h-5 text-sm text-gray-600 dark:text-gray-300"
                    role="status"
                    aria-live="polite"
                  >
                    {sending ? "Sending message…" : contactStatus}
                  </p>
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full rounded-md bg-[#0097a7] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00838f] disabled:cursor-wait disabled:opacity-60"
                  >
                    {sending ? "Sending…" : "Send Message"}
                  </button>
                </form>
              </div>
              <div>
                <h3 className="text-lg font-bold">Professional Links</h3>
                <div className="mt-4 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                  {socialLinks.map((link) => {
                    const Icon =
                      link.icon === "github"
                        ? Github
                        : link.icon === "linkedin"
                          ? Linkedin
                          : link.icon === "email"
                            ? Mail
                            : ExternalLink;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                        className="flex items-center gap-4 py-4 transition-colors hover:text-[#00838f] dark:hover:text-[#55cbd1]"
                      >
                        <Icon size={20} className="shrink-0 text-[#0097a7]" />
                        <span className="flex-1 text-sm font-medium">
                          {link.label}
                        </span>
                        <ExternalLink size={15} className="text-gray-400" />
                      </a>
                    );
                  })}
                </div>
                <p className={`mt-5 text-sm leading-6 ${mutedText}`}>
                  London, United Kingdom
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 px-4 py-6 dark:border-gray-800">
        <div
          className={`mx-auto flex max-w-6xl flex-col justify-between gap-2 text-sm sm:flex-row ${mutedText}`}
        >
          <p>© {new Date().getFullYear()} Suhud Ayodeji Yekini</p>
          <p>Software &amp; Data Systems Engineer · London, UK</p>
        </div>
      </footer>
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-xs font-semibold uppercase tracking-normal text-[#00838f] dark:text-[#55cbd1]">
        {eyebrow}
      </p>
      <h2 className={`${sectionHeading} mt-2`}>{title}</h2>
    </div>
  );
}
