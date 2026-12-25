import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { ROUTES } from '../config/navigation';
import rankingsPdf from '../Indians in WR4GD Ranking.pdf';
import Press from '../Press.png';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38 } },
};

const NewsWR4GDRankings = () => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={containerVariants}
    className="font-quicksand"
  >
    <motion.section variants={itemVariants} className="section-padding bg-[#f2f1ea]">
      <div className="container-custom max-w-5xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-quicksand font-semibold text-primary-blue leading-tight mb-8">
          Seven Indian Golfers Enter the World Rankings Following the 2nd India Adaptive Golf Open 2026
        </h1>
        <Link to={ROUTES.news}>
          <Button variant="outline" size="md">← Back to News</Button>
        </Link>
      </div>
    </motion.section>

    <motion.section variants={itemVariants} className="section-padding bg-white">
      <div className="container-custom max-w-5xl space-y-8">
        <div className="w-24 h-1 bg-primary-green/45 rounded-full" />

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          The 2nd India Adaptive Golf Open 2026, organised by the Adaptive Golf Alliance Foundation at the Karnataka Golf Association, Bengaluru, on 11–12 November 2026, marked a significant milestone for Adaptive Golf in India.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          For the first time in India, the tournament received WR4GD (World Ranking for Golfers with Disability) badging from EDGA Golf and was conducted in accordance with its prescribed standards.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          The tournament witnessed participation from 19 golfers across India, ranging from 10 to 69 years of age, competing across different disability categories. Following the event, seven Indian golfers featured in the international WR4GD rankings across Gross Stroke Play, Net Stroke Play and Stableford divisions, taking India from just one ranked player in January 2026 to seven.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          This achievement marks an important step towards building a stronger and more inclusive Adaptive Golf ecosystem in India.
        </p>

        <div className="pt-3">
          <h2 className="text-2xl md:text-3xl font-quicksand font-semibold text-primary-blue mb-5">
            Featured Video
          </h2>
          <div className="relative w-full bg-black rounded-2xl overflow-hidden shadow-lg" style={{ aspectRatio: '16/9' }}>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/WPEM40afFfU"
              title="2nd India Adaptive Golf Open 2026 - WR4GD Rankings"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            />
          </div>
        </div>
      </div>
    </motion.section>

    <motion.section variants={itemVariants} className="section-padding bg-[#f2f1ea]">
      <div className="container-custom max-w-5xl">
        <h2 className="text-2xl md:text-3xl font-quicksand font-semibold text-primary-blue mb-10">
          Rankings &amp; Resources
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
          >
            <div className="relative overflow-hidden bg-gray-100">
              <img
                src={Press}
                alt="WR4GD rankings resource"
                className="w-full h-64 object-cover object-center object-top"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-green mb-2">
                Official Rankings
              </p>
              <h3 className="text-base font-quicksand font-bold text-primary-blue leading-snug mb-2">
                Indians in WR4GD Rankings
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                View the Indian golfers featured in the international WR4GD rankings following the tournament.
              </p>
              <a
                href={rankingsPdf}
                download="Indians-in-WR4GD-Rankings.pdf"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3f8354] transition-colors duration-300"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download PDF
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  </motion.div>
);

export default NewsWR4GDRankings;
