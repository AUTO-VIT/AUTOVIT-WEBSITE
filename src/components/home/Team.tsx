"use client";

import { useEffect, useRef, useState } from "react";
import { ref, onValue } from "firebase/database";
import { rtdb } from "@/lib/firebase";
import { convertDriveUrl } from "@/lib/driveUrl";
import { ChevronLeft, ChevronRight, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  github: string;
  linkedin: string;
  order: number;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AV";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Team() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    const teamRef = ref(rtdb, "team");
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 8000);

    const unsubscribe = onValue(
      teamRef,
      (snapshot) => {
        clearTimeout(timeoutId);
        const data = snapshot.val();

        if (data) {
          const teamData = Object.keys(data).map((key) => ({
            id: key,
            ...data[key],
          })) as TeamMember[];

          setTeam(teamData.sort((a, b) => a.order - b.order));
        } else {
          setTeam([]);
        }

        setLoading(false);
      },
      () => {
        clearTimeout(timeoutId);
        setLoading(false);
      }
    );

    return () => {
      clearTimeout(timeoutId);
      unsubscribe();
    };
  }, []);

  return (
    <section
      id="team"
      className="relative z-10 py-24 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col items-end text-right"
        >
          <h2 className="section-title">Leadership Team</h2>
          <div className="title-underline origin-right"></div>
        </motion.div>

        {loading ? (
          <div className="flex flex-col justify-center items-center py-20 gap-4">
            <div className="animate-spin text-red-600 w-10 h-10 border-4 border-red-600/20 border-t-red-600 rounded-full"></div>

            <p className="text-gray-600 dark:text-gray-300 font-rajdhani uppercase tracking-widest">
              Loading Team...
            </p>
          </div>
        ) : team.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-gray-200 dark:border-[#991b1b]/30 rounded-sm max-w-xl mx-auto">
            <p className="font-orbitron text-lg font-bold uppercase tracking-widest text-gray-900 dark:text-white mb-2">
              Team Roster Updating
            </p>
            <p className="font-rajdhani text-base text-gray-600 dark:text-gray-300">
              Our leadership directory is currently unavailable. Please check back soon or reach out via the contact section below.
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="team-swiper-container relative px-4"
          >
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={30}
              slidesPerView={1}
              loop={team.length > 4}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                setActiveIndex(swiper.realIndex);
              }}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.realIndex);
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
                1280: {
                  slidesPerView: 4,
                },
              }}
              className="pb-14"
            >
              {team.map((member) => (
                <SwiperSlide
                  key={member.id}
                  className="h-auto flex"
                >
                  <div className="bg-white/40 dark:bg-zinc-900/60 backdrop-blur-md p-8 rounded-sm shadow-sm dark:shadow-md border border-gray-200 dark:border-[#991b1b]/30 flex flex-col items-center text-center group transition-all hover:shadow-xl dark:hover:shadow-red-500/20 hover:border-red-600/50 dark:hover:border-[#991b1b]/40 w-full min-h-[420px]">

                    <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-2 border-red-600/10 group-hover:border-red-600 dark:group-hover:border-red-500 transition-colors flex-shrink-0">
                      {member.photoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={convertDriveUrl(member.photoUrl)}
                          alt={member.name}
                          className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
                        />
                      ) : (
                        <div
                          aria-label={`${member.name} initials`}
                          className="w-full h-full flex items-center justify-center bg-red-600/10 dark:bg-red-900/30 text-red-700 dark:text-red-300 font-orbitron font-bold text-2xl select-none"
                        >
                          {getInitials(member.name)}
                        </div>
                      )}
                    </div>

                    <h3 className="font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2 min-h-[32px] flex items-center justify-center">
                      {member.role}
                    </h3>

                    <h4 className="font-orbitron text-xl font-bold uppercase tracking-tighter text-gray-900 dark:text-white mb-6 min-h-[64px] flex items-center justify-center">
                      {member.name}
                    </h4>

                    <div className="flex items-center justify-center gap-4 mt-auto min-h-[28px]">
                      {member.github && (
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} GitHub`}
                          className="text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                        >
                          <Github size={20} aria-hidden="true" />
                        </a>
                      )}

                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn`}
                          className="text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                        >
                          <Linkedin size={20} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="flex items-center justify-center gap-4 mt-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                disabled={team.length <= 1}
                aria-label="Previous team member"
                className="w-10 h-10 rounded-full border border-gray-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 text-gray-700 dark:text-gray-200 hover:border-red-600 hover:text-red-600 dark:hover:border-red-500 dark:hover:text-red-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                className="font-orbitron text-xs font-bold tracking-widest text-gray-700 dark:text-gray-300 min-w-[4rem] text-center"
              >
                {activeIndex + 1} / {team.length}
              </span>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                disabled={team.length <= 1}
                aria-label="Next team member"
                className="w-10 h-10 rounded-full border border-gray-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 text-gray-700 dark:text-gray-200 hover:border-red-600 hover:text-red-600 dark:hover:border-red-500 dark:hover:text-red-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

