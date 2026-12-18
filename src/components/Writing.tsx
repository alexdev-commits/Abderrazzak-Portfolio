"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { writings } from "@/data/portfolio";
import { CardOverlay } from "./CardOverlay";
import { ExternalLink } from "./Link";
import { itemVariants } from "./motion";

export function Writing() {
  return (
    <div>
      <ul className="group/list">
        {writings.map((post, index) => (
          <motion.li key={index} className="mb-12" variants={itemVariants}>
            <div className="group relative grid grid-cols-8 gap-4 transition-all sm:items-center sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <CardOverlay />
              <Image
                className="z-10 col-span-2 aspect-video rounded border-2 border-slate-200/10 object-cover transition group-hover:border-slate-200/30 sm:col-span-2"
                src={post.image.src}
                alt={post.image.alt}
                width={200}
                height={48}
              />
              <div className="z-10 col-span-6">
                <p className="-mt-1 text-sm font-semibold leading-6">
                  {post.date}
                </p>
                <h3 className="-mt-1">
                  <ExternalLink title={post.title} url={post.url} fill />
                </h3>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
