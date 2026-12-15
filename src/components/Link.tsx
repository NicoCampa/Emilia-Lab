"use client";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import { localizedPath } from "@/content/locales";
import { useLanguage } from "./LanguageProvider";

type Props = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };
export default function Link({ href, ...props }: Props) {
  const { locale } = useLanguage();
  return <NextLink {...props} href={localizedPath(href, locale)} />;
}
