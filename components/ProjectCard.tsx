"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaLocationArrow } from "react-icons/fa6";
import { projects } from "@/data";
import { cn } from "@/lib/utils";
import { PinContainer } from "./ui/Pin";
import { resolveFullStackIcons, StackIconRow } from "./ui/StackIconRow";

export type ProjectItem = (typeof projects)[number];

type ProjectCardProps = {
  item: ProjectItem;
  title: string;
  des: string;
  checkLiveSite: string;
  showClientBadge: boolean;
  /** "home" = seção na home (largura fixa, Pin centralizado). "grid" = página /projects (largura 100% do grid). */
  variant: "home" | "grid";
};

export function ProjectCard({
  item,
  title,
  des,
  checkLiveSite,
  showClientBadge,
  variant,
}: ProjectCardProps) {
  const router = useRouter();
  const isGrid = variant === "grid";

  const content = (
    <>
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden h-[20vh] lg:h-[30vh] mb-10",
          isGrid ? "w-full" : "sm:w-96 w-[80vw]",
        )}
      >
        <div
          className="absolute inset-0 overflow-hidden lg:rounded-3xl"
          style={{ backgroundColor: "#13162D" }}
        >
          <img src="/bg.png" alt="" className="h-full w-full object-cover opacity-40" />
        </div>
        <img
          src={item.img}
          alt={title}
          className="relative z-10 max-h-full max-w-full object-contain object-center"
        />
      </div>

      <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1 text-white">
        {title}
      </h1>

      <p
        className="lg:text-xl lg:font-normal font-light text-sm line-clamp-2"
        style={{ color: "#BEC1DD", margin: "1vh 0" }}
      >
        {des}
      </p>

      {showClientBadge && "clientName" in item && item.clientName && (
        <div className="flex items-center gap-2 mt-2">
          {"clientLogo" in item && item.clientLogo && (
            <img
              src={item.clientLogo}
              alt=""
              className="h-6 w-auto object-contain rounded"
            />
          )}
          <span className="text-xs text-white-200/80">{item.clientName}</span>
        </div>
      )}

      <div className="flex items-center justify-between mt-7 mb-3">
        <div className="flex items-center">
          <StackIconRow
            icons={item.iconLists ?? []}
            fullIcons={resolveFullStackIcons(item.iconLists, item.iconListsDetail)}
            maxVisible={5}
            size="sm"
            overlap={isGrid ? "none" : "translate"}
          />
        </div>
        <div className="flex justify-center items-center">
          <span className="flex items-center lg:text-xl md:text-xs text-sm text-purple">
            {checkLiveSite}
            <FaLocationArrow className="ms-3" color="#CBACF9" />
          </span>
        </div>
      </div>
    </>
  );

  if (isGrid) {
    return (
      <div className="flex h-auto w-full min-w-0 items-center justify-center md:h-[25rem] lg:min-h-[32.5rem]">
        <PinContainer
          title={checkLiveSite}
          href={`/${item.id}`}
          fullWidth
          className="w-full min-w-0"
        >
          <Link
            href={`/${item.id}`}
            className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-purple/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black-100 rounded-xl"
          >
            {content}
          </Link>
        </PinContainer>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      className="flex h-auto w-[80vw] cursor-pointer items-center justify-center sm:w-96 md:h-[25rem] lg:min-h-[32.5rem]"
      onClick={() => router.push(`/${item.id}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.push(`/${item.id}`);
        }
      }}
    >
      <PinContainer title={checkLiveSite} href={`/${item.id}`}>
        {content}
      </PinContainer>
    </div>
  );
}
