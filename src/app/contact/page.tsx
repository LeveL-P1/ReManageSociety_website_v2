import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import ContactPage from "./ClientPage";

export const metadata: Metadata = createPageMetadata("/contact");

export default ContactPage;
