import React from 'react'
import {motion} from "motion/react";

export default function EventHero() {
  return (
    <>
         <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 border-l-[4px] border-[#C1121F] pl-5"
        >
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C1121F]">
            Agenda
          </p>
          <h1 className="text-[32px] font-bold tracking-tight text-gray-900 sm:text-[38px]">
            Evenements et forums
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#576962]">
            Retrouvez les forums, salons et webinaires a venir, puis filtrez rapidement
            selon le format qui vous interesse.
          </p>
        </motion.div>
    </>
  )
}
