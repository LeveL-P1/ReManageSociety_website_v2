"use client";

import { motion } from "framer-motion";

export function MobileApkSection() {
  return (
    <section
      id="mobile"
      className="relative overflow-hidden bg-white px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-10"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="relative mx-auto min-h-[430px] max-w-[1080px] sm:min-h-[560px] lg:min-h-[700px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 34 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative mx-auto w-[78%] rounded-[18px] border border-[#dddddb] bg-white p-2 shadow-[0_34px_90px_rgba(30,32,25,0.16)] sm:w-[82%] sm:p-3 lg:w-[86%]"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-[#e8e8e3]">
              <div className="absolute inset-4 grid grid-cols-[0.25fr_0.75fr] gap-4 opacity-70 sm:inset-5 sm:gap-5">
                <div className="rounded-[10px] bg-[#dfdfda]" />
                <div className="grid grid-rows-[0.12fr_0.28fr_0.6fr] gap-4 sm:gap-5">
                  <div className="w-[34%] rounded-[10px] bg-[#deded9]" />
                  <div className="grid grid-cols-3 gap-4 sm:gap-5">
                    <div className="rounded-[10px] border border-[#d5dac4] bg-[#e4e6d9]" />
                    <div className="rounded-[10px] bg-[#deded9]" />
                    <div className="rounded-[10px] bg-[#deded9]" />
                  </div>
                  <div className="relative rounded-[10px] bg-[#deded9]">
                    <div className="absolute left-1/2 top-[22%] flex -translate-x-1/2 items-center rounded-full bg-white/78 px-3 py-1 text-[10px] font-semibold text-white shadow-sm sm:text-sm">
                      <span className="rounded-sm bg-[#3469dc] px-1.5 py-0.5 leading-none">
                        Desktop Dashboard View
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/65 via-white/20 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -54, y: 80 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute bottom-[68px] left-[2%] z-10 w-[150px] sm:bottom-[78px] sm:left-[-1%] sm:w-[220px] lg:bottom-[118px] lg:left-[-6%] lg:w-[270px]"
          >
            <div className="rounded-[28px] border-[8px] border-white bg-[#f4f4ef] p-4 shadow-[0_42px_90px_rgba(34,35,28,0.28)] sm:rounded-[40px] sm:border-[10px] sm:p-6">
              <div className="relative aspect-[9/19.5] overflow-hidden rounded-[20px] bg-[#e9e9e4] sm:rounded-[30px]">
                <div className="absolute left-1/2 top-[8%] h-1.5 w-9 -translate-x-1/2 rounded-full bg-[#d2d8ba] sm:h-2 sm:w-12" />
                <div className="absolute inset-x-[8%] top-[18%] h-[26%] rounded-[14px] bg-[#deded8] sm:rounded-[18px]" />
                <div className="absolute inset-x-[8%] top-[48%] flex flex-col gap-2">
                  <div className="h-3 rounded bg-[#dcdcd5]" />
                  <div className="h-3 w-[68%] rounded bg-[#dcdcd5]" />
                </div>
                <div className="absolute left-[15%] top-[50%] rotate-[-10deg] rounded-full bg-[#dce3bd] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#668000] sm:px-3 sm:text-xs">
                  Mobile Lead Detail
                </div>
                <div className="absolute inset-x-[8%] bottom-[6%] flex flex-col gap-2.5 sm:gap-3">
                  <div className="h-9 rounded-[10px] bg-[#dfdfd9] sm:h-12 sm:rounded-[14px]" />
                  <div className="h-9 rounded-[10px] bg-[#dfdfd9] sm:h-12 sm:rounded-[14px]" />
                  <div className="h-9 rounded-[10px] bg-[#dfdfd9] sm:h-12 sm:rounded-[14px]" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 54, y: 72 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute right-[2%] top-[158px] z-10 w-[130px] sm:right-[-1%] sm:top-[220px] sm:w-[190px] lg:right-[-7%] lg:top-[228px] lg:w-[235px]"
          >
            <div className="rounded-[28px] border-[8px] border-white bg-[#f4f4ef] p-3 shadow-[0_42px_90px_rgba(34,35,28,0.28)] sm:rounded-[40px] sm:border-[9px] sm:p-5">
              <div className="relative aspect-[9/19.5] overflow-hidden rounded-[20px] bg-[#e9e9e4] sm:rounded-[30px]">
                <div className="absolute left-1/2 top-[11%] h-1.5 w-8 -translate-x-1/2 rounded-full bg-[#d7d7d0] sm:h-2 sm:w-9" />
                <div className="absolute left-1/2 top-[20%] size-14 -translate-x-1/2 rounded-full bg-[#dde0cf] sm:size-16" />
                <div className="absolute left-1/2 top-[38%] h-3 w-[58%] -translate-x-1/2 rounded bg-[#dcdcd5]" />
                <div className="absolute inset-x-[8%] top-[46%] grid grid-cols-2 gap-2">
                  <div className="h-16 rounded-[10px] bg-[#dfdfd9] sm:h-20 sm:rounded-[14px]" />
                  <div className="h-16 rounded-[10px] bg-[#dfdfd9] sm:h-20 sm:rounded-[14px]" />
                </div>
                <div className="absolute left-1/2 top-[49%] -translate-x-1/2 rotate-[8deg] rounded-full bg-[#e1e2d5] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#5b5f34] sm:text-xs">
                  Insights
                </div>
                <div className="absolute inset-x-[8%] bottom-[6%] h-[28%] rounded-[12px] bg-[#dfdfd9] sm:rounded-[14px]" />
              </div>
            </div>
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
