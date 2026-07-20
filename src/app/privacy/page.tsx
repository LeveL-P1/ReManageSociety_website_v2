import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import PrivacyPage from "./ClientPage";

export const metadata: Metadata = createPageMetadata("/privacy");

export default PrivacyPage;
