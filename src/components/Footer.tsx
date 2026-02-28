import Link from "next/link";
import { Locale } from "@/types";
import { getDictionary } from "@/lib/dictionary";
import { Twitter, Linkedin, Instagram, Youtube } from "lucide-react";
import LanguageSwitcher from "./ui/LanguageSwitcher";

export default async function Footer({ lang }: { lang: Locale }) {
  const dict = await getDictionary(lang);

  return (
    <footer className=" py-16 text-gray-700 container">footer section</footer>
  );
}
