import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import TermsPage from "./ClientPage";

export const metadata: Metadata = createPageMetadata("/terms");

export default TermsPage;
