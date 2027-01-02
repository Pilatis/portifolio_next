"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { IoArrowBack } from "react-icons/io5";
import { FaLocationArrow } from "react-icons/fa6";
import {
  getWorkExperience,
  projects,
  getProjectTranslationItem,
  type ExperienceStackGroup,
  type ExperienceStackGroupId,
} from "@/data";
import { useLanguage } from "@/context/LanguageContext";
import { StackTooltip } from "@/components/ui/StackTooltip";
import {
  getStackLabel,
  normalizeStackIcon,
  resolveFullStackIcons,
} from "@/components/ui/StackIconRow";
import { formatExperienceDuration } from "@/lib/formatExperienceDuration";
import { cn } from "@/lib/utils";

type WorkItem = { title: string; description: string };

type ExpDetailItemT = {
  id?: string;
  title: string;
  company: string;
  period: string;
  location?: string;
  desc: string;
  summary?: string;
  works?: WorkItem[];
  learned?: string[];
  outcomes?: string[];
};

type ExperienceT = {
  backToExperience: string;
  notFound: string;
  aboutTitle: string;
  worksTitle: string;
  learnedTitle: string;
  outcomesTitle: string;
  stackTitle: string;
  relatedProjectsTitle: string;
  viewDetails: string;
  stackGroups: Record<ExperienceStackGroupId, string>;
  items: ExpDetailItemT[];
};

function stackGroupLabel(
  id: ExperienceStackGroupId,
  labels: Record<ExperienceStackGroupId, string>,
): string {
  switch (id) {
    case "frontend":
    case "backend":
    case "data":
    case "mobile":
    case "infra":
      return labels[id];
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

function StackChip({
  icon,
  label,
}: {
  icon?: string;
  label: string;
}) {
  const src = icon ? normalizeStackIcon(icon) : null;

  return (
    <StackTooltip label={label}>
      <div className="flex items-center gap-2 rounded-xl border border-white/[0.1] bg-black/50 px-2.5 py-1.5">
        {src ? (
          <img src={src} alt="" className="h-5 w-5 object-contain" />
        ) : null}
        <span className="text-xs text-white-200">{label}</span>
      </div>
    </StackTooltip>
  );
}

function StackGroups({
  groups,
  fallbackIcons,
  labels,
}: {
  groups?: ExperienceStackGroup[];
  fallbackIcons: string[];
  labels: Record<ExperienceStackGroupId, string>;
}) {
  if (groups && groups.length > 0) {
    return (
      <div className="space-y-5">
        {groups.map((group) => (
          <div key={group.id}>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
              {stackGroupLabel(group.id, labels)}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {group.icons.map((icon) => {
                const src = normalizeStackIcon(icon);
                return (
                  <StackChip
                    key={src}
                    icon={src}
                    label={getStackLabel(src)}
                  />
                );
              })}
              {(group.extras ?? []).map((extra) => (
                <StackChip key={extra} label={extra} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2.5">
      {fallbackIcons.map((icon) => {
        const src = normalizeStackIcon(icon);
        return (
          <StackChip key={src} icon={src} label={getStackLabel(src)} />
        );
      })}
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-lg font-semibold text-purple md:text-xl">{children}</h2>
  );
}

export default function ExperienceDetailPage() {
  const { id } = useParams();
  const { t, lang } = useLanguage();
  const experienceT = t("experience") as ExperienceT;
  const projectsT = t("projects") as {
    checkLiveSite: string;
    items: Array<{ title: string; des: string }>;
  };

  const expId = String(id);
  const exp = getWorkExperience(expId);
  const itemT = experienceT.items.find((it) => it.id === expId);

  if (!exp) {
    return (
      <div
        key={lang}
        className="flex min-h-screen flex-col items-center justify-center bg-black-100 px-4"
      >
        <p className="mb-6 text-lg text-white-200">{experienceT.notFound}</p>
        <Link
          href="/#experience"
          className="flex items-center gap-2 text-purple hover:underline"
        >
          <IoArrowBack /> {experienceT.backToExperience}
        </Link>
      </div>
    );
  }

  const title = itemT?.title ?? exp.title;
  const company = itemT?.company ?? exp.company;
  const period = itemT?.period ?? exp.period;
  const duration = formatExperienceDuration(exp.startedAt, exp.endedAt, lang);
  const location = itemT?.location ?? exp.location;
  const summary = itemT?.summary ?? itemT?.desc ?? "";
  const works = itemT?.works ?? [];
  const learned = itemT?.learned ?? [];
  const outcomes = itemT?.outcomes ?? [];
  const stackIcons = resolveFullStackIcons(exp.iconLists, exp.iconListsDetail);
  const logoSrc = exp.companyLogo ?? exp.thumbnail;

  const related =
    exp.relatedProjectIds
      ?.map((pid) => projects.find((p) => p.id === pid))
      .filter(Boolean) ?? [];

  return (
    <div key={lang} className="relative min-h-screen bg-black-100">
      <div
        className="pointer-events-none fixed inset-0 bg-grid-white/[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgba(255,255,255,0.03)'%3E%3Cpath d='M0 .5H31.5V32'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="pointer-events-none fixed inset-0 bg-black-100 [mask-image:radial-gradient(ellipse_at_center,transparent_40%,black)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8 md:mb-12"
        >
          <Link
            href="/#experience"
            className="inline-flex items-center gap-2 text-sm text-white-200 transition-colors hover:text-purple md:text-base"
          >
            <IoArrowBack className="text-lg" /> {experienceT.backToExperience}
          </Link>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10 border-b border-white/10 pb-8 md:mb-12"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
            {logoSrc && (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/40 sm:h-20 sm:w-20">
                <img
                  src={logoSrc}
                  alt=""
                  className={cn(
                    "object-contain",
                    exp.companyLogo
                      ? "h-full w-full p-2"
                      : "h-12 w-12 sm:h-14 sm:w-14",
                  )}
                />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mt-3 text-base text-white-200 md:text-lg">{company}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-purple/30 bg-purple/10 px-3 py-1 text-xs font-medium text-purple sm:text-sm">
                  {period}
                </span>
                {duration ? (
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white-200 sm:text-sm">
                    {duration}
                  </span>
                ) : null}
                {location ? (
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white-200 sm:text-sm">
                    {location}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </motion.header>

        {summary && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="mb-10 md:mb-12"
          >
            <SectionHeading>{experienceT.aboutTitle}</SectionHeading>
            <p className="mt-4 text-base leading-relaxed text-white-200 md:text-lg">
              {summary}
            </p>
          </motion.section>
        )}

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(300px,360px)] lg:gap-12">
          <div className="space-y-10">
            {works.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1 }}
              >
                <SectionHeading>{experienceT.worksTitle}</SectionHeading>
                <ul className="mt-5 grid gap-4">
                  {works.map((work, index) => (
                    <li
                      key={work.title}
                      className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-black-200/80 p-5"
                    >
                      <span
                        aria-hidden
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple/10 text-sm font-semibold tabular-nums text-purple ring-1 ring-white/10"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold tracking-tight text-white">
                          {work.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-white-200">
                          {work.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.section>
            )}

            {(learned.length > 0 || outcomes.length > 0) && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.18 }}
                className="grid gap-6 md:grid-cols-2"
              >
                {learned.length > 0 && (
                  <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
                    <SectionHeading>{experienceT.learnedTitle}</SectionHeading>
                    <ul className="mt-4 space-y-3">
                      {learned.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-sm leading-relaxed text-white-200"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {outcomes.length > 0 && (
                  <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
                    <SectionHeading>{experienceT.outcomesTitle}</SectionHeading>
                    <ul className="mt-4 space-y-3">
                      {outcomes.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-sm leading-relaxed text-white-200"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </motion.div>
            )}

            {related.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.24 }}
              >
                <SectionHeading>{experienceT.relatedProjectsTitle}</SectionHeading>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {related.map((project) => {
                    if (!project) return null;
                    const pItem = getProjectTranslationItem(
                      projectsT.items,
                      project.id,
                    );
                    const pTitle = pItem?.title ?? project.title;
                    const pDes = pItem?.des ?? project.des;
                    return (
                      <li key={project.id}>
                        <Link
                          href={`/${project.id}`}
                          className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-black/40 transition-colors hover:border-purple/40"
                        >
                          <span className="relative block aspect-[16/9] overflow-hidden bg-black-200">
                            <img
                              src={project.img}
                              alt=""
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </span>
                          <span className="flex flex-1 flex-col p-4">
                            <span className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold text-white group-hover:text-purple">
                                {pTitle}
                              </span>
                              <FaLocationArrow className="mt-0.5 shrink-0 text-[10px] text-purple opacity-70" />
                            </span>
                            <span className="mt-2 line-clamp-2 text-xs leading-relaxed text-white-200/80">
                              {pDes}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </motion.section>
            )}
          </div>

          {stackIcons.length > 0 && (
            <motion.aside
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="order-first lg:order-none lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto"
            >
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
                <SectionHeading>{experienceT.stackTitle}</SectionHeading>
                <div className="mt-5">
                  <StackGroups
                    groups={exp.stackGroups}
                    fallbackIcons={stackIcons}
                    labels={experienceT.stackGroups}
                  />
                </div>
              </div>
            </motion.aside>
          )}
        </div>
      </div>
    </div>
  );
}
