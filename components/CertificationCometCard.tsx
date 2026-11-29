"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Certification } from "@/data";
import type { CertificationItemT, CertificationCardLabels } from "./CertificationCard";
import { FaLocationArrow } from "react-icons/fa6";
import { useLanguage } from "@/context/LanguageContext";
import { CometCard } from "@/components/ui/comet-card";
import { formatCertDateRange } from "@/lib/formatCertDate";

export type CertificationCometCardProps = {
  cert: Certification;
  itemT: CertificationItemT | undefined;
  inProgress: string;
  compact: boolean;
  viewDetailsLabel: string;
  labels: CertificationCardLabels;
};

/**
 * Card de certificação com efeito 3D (CometCard). Usado apenas na página principal.
 */
export function CertificationCometCard({
  cert,
  itemT,
  inProgress,
  compact,
  viewDetailsLabel,
  labels,
}: CertificationCometCardProps) {
  const { lang } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const displayImage =
    cert.imagePt != null || cert.imageEn != null
      ? (lang === "pt" ? cert.imagePt ?? cert.image : cert.imageEn ?? cert.image)
      : (cert.images?.[0] ?? cert.image);
  const showPlaceholder = !displayImage || imgError;
  const detailHref = `/certifications/${cert.id}?from=home`;
  const rawSkills = itemT?.skills ?? cert.skills;
  const displaySkills = rawSkills.slice(0, 3);
  const practicalApplication = itemT?.practicalApplication ?? cert.practicalApplication;
  const impact = itemT?.impact ?? cert.impact;
  const hasExtra = Boolean(practicalApplication || impact || displaySkills.length > 0);

  return (
    <div className="w-full h-full min-h-0">
      <CometCard className="mx-auto h-full w-full max-w-96" rotateDepth={12} translateDepth={14}>
        <Link
          href={detailHref}
          className="flex h-full min-h-[34rem] w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.1] p-4 shadow-[0_8px_16px_rgb(0_0_0/0.4)] transition duration-700 hover:border-white/[0.2] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black-100 md:[transform-style:preserve-3d]"
          aria-label={itemT?.title ?? cert.title}
        >
          {/* Área da imagem – igual ao card padrão */}
          <div className="relative mb-6 flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl">
            <div
              className="absolute inset-0 overflow-hidden rounded-2xl"
              style={{ backgroundColor: "#13162D" }}
            >
              <Image
                src="/bg.png"
                alt=""
                fill
                sizes="(max-width: 768px) 85vw, 400px"
                className="object-cover opacity-40"
              />
            </div>
            {showPlaceholder ? (
              <div className="z-10 absolute inset-0 flex items-center justify-center text-white-200/60 text-sm rounded-2xl bg-black-300/80">
                Certificado
              </div>
            ) : (
              <div className="z-10 absolute inset-0">
                <Image
                  src={displayImage}
                  alt={itemT?.title ?? cert.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 85vw, 400px"
                  className="object-contain"
                  onError={() => setImgError(true)}
                />
              </div>
            )}
          </div>

          <h2 className="mb-1 line-clamp-2 shrink-0 text-base font-bold text-white md:text-lg lg:text-xl">
            {itemT?.title ?? cert.title}
          </h2>

          <p className="mb-3 flex shrink-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-white-200/90">
            <span>{itemT?.issuer ?? cert.issuer}</span>
            <span className="text-white-200/50">·</span>
            <span>{formatCertDateRange(cert.startedAt, cert.issuedAt, inProgress, lang)}</span>
            {cert.hours && (
              <>
                <span className="text-white-200/50">·</span>
                <span>{cert.hours}</span>
              </>
            )}
          </p>

          {cert.credentialUrl && (
            <span
              role="link"
              tabIndex={0}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(cert.credentialUrl, "_blank", "noopener,noreferrer");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(cert.credentialUrl, "_blank", "noopener,noreferrer");
                }
              }}
              className="mb-3 inline-flex min-w-0 max-w-full shrink-0 cursor-pointer items-center gap-1.5 text-xs text-purple hover:underline"
            >
              <span className="shrink-0">{labels.verifyCredential ?? "Verificar credencial"}</span>
              {cert.credentialId ? (
                <span className="truncate text-white-200/60">#{cert.credentialId}</span>
              ) : null}
            </span>
          )}

          {!compact && hasExtra && (
            <div className="min-h-0 flex-1 space-y-3 overflow-hidden">
              {displaySkills.length > 0 && (
                <ul className="flex max-h-7 flex-wrap gap-1.5 overflow-hidden">
                  {displaySkills.map((skill) => (
                    <li key={skill} className="max-w-full shrink-0">
                      <span className="block max-w-[11rem] truncate rounded-full border border-white/[0.2] bg-black px-2 py-0.5 text-xs text-white-200">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {practicalApplication && (
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-purple/90">
                    {labels.practicalApplicationLabel}
                  </p>
                  <p className="line-clamp-2 text-sm leading-snug text-white-200/85">
                    {practicalApplication}
                  </p>
                </div>
              )}
              {impact && (
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-purple/90">
                    {labels.impactLabel}
                  </p>
                  <p className="line-clamp-2 text-sm leading-snug text-white-200/85">
                    {impact}
                  </p>
                </div>
              )}
            </div>
          )}

          {compact && (
            <p className="mb-3 line-clamp-2 flex-1 text-sm text-white-200/85">
              {itemT?.description ?? cert.description}
            </p>
          )}

          <div className="mt-auto flex shrink-0 items-center justify-end pt-4">
            <span className="flex items-center text-sm font-medium text-purple hover:underline">
              {viewDetailsLabel}
              <FaLocationArrow className="ms-2" color="#CBACF9" size={14} />
            </span>
          </div>
        </Link>
      </CometCard>
    </div>
  );
}
