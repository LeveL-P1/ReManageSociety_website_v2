import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import RefundPage from "./ClientPage";

export const metadata: Metadata = createPageMetadata("/refund");

export default RefundPage;
