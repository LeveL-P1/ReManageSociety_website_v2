"use client";

import { motion } from "framer-motion";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import Image from "next/image";

type PhoneMockupProps = {
  alt: string;
  sizes: string;
  src: string;
};

function PhoneMockup({ alt, sizes, src }: PhoneMockupProps) {
  return (
    <div className="rounded-[16px] border-[1.5px] border-[#ff5a0d] bg-[#fcfbed] p-px shadow-[0_20px_46px_rgba(20,23,20,0.24)] sm:rounded-[20px] sm:p-[1.5px]">
      <div className="relative aspect-[9/17] overflow-hidden rounded-[12px] bg-[#fcfbed] sm:rounded-[16px]">
        <div className="absolute inset-x-0 top-0 z-10 flex h-[5.882%] items-center justify-between bg-[#fcfbed] px-[7%] text-[5px] font-semibold leading-none text-[#202320] sm:text-[7px]">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <Signal aria-hidden="true" size="1em" strokeWidth={2.5} />
            <Wifi aria-hidden="true" size="1em" strokeWidth={2.5} />
            <BatteryFull aria-hidden="true" size="1.25em" strokeWidth={2.5} />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 top-[5.882%]">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </div>
      </div>
    </div>
  );
}

export function MobileApkSection() {
  return (
    <section
      id="mobile"
      aria-label="Product screenshot mockup"
      className="relative overflow-hidden bg-white px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-10"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="relative mx-auto min-h-[430px] max-w-[1280px] sm:min-h-[570px] lg:min-h-[720px]">
          <div className="pointer-events-none absolute left-1/2 top-[72%] hidden h-20 w-[70%] -translate-x-1/2 rounded-[999px] bg-black/10 blur-3xl sm:block" />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 34 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative mx-auto w-[78%] max-w-[1058px] rounded-[18px] border-[1.5px] border-[#ff5a0d] bg-white p-2 shadow-[0_30px_88px_rgba(34,35,28,0.14)] sm:w-[82%] sm:p-3 lg:w-[82.8%]"
          >
            <div className="relative aspect-[2/1] overflow-hidden rounded-[10px] bg-[#fcfbed]">
              <Image
                src="/images/mockups/dashboard.png"
                alt="ReManage society dashboard"
                fill
                sizes="(max-width: 640px) 78vw, (max-width: 1024px) 82vw, 1058px"
                className="object-contain"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -54, y: 80 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute bottom-[68px] left-[2%] z-10 w-[134px] sm:bottom-[82px] sm:left-[1%] sm:w-[190px] lg:bottom-[122px] lg:left-[1.3%] lg:w-[230px]"
          >
            <PhoneMockup
              src="/images/mockups/resident-mobile-app.png"
              alt="ReManage resident mobile app home screen"
              sizes="(max-width: 640px) 134px, (max-width: 1024px) 190px, 230px"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 54, y: 72 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute right-[2%] top-[158px] z-10 w-[116px] sm:right-[2%] sm:top-[222px] sm:w-[165px] lg:right-[2.5%] lg:top-[232px] lg:w-[198px]"
          >
            <PhoneMockup
              src="/images/mockups/resident-help-desk.png"
              alt="ReManage resident help desk screen"
              sizes="(max-width: 640px) 116px, (max-width: 1024px) 165px, 198px"
            />
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-3 text-center text-xs italic text-[#8b9178] sm:text-sm"
        >
          Screenshots are for illustrative purposes and represent the potential UI layout.
        </motion.p>
      </div>
    </section>
  );
}
