import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { ROUTES } from '../config/navigation';
import aniNews from '../ani news.png';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38 } },
};

const NewsDPWorldSupport = () => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={containerVariants}
    className="font-quicksand"
  >
    <motion.section variants={itemVariants} className="section-padding bg-[#f2f1ea]">
      <div className="container-custom max-w-5xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-quicksand font-semibold text-primary-blue leading-tight mb-8">
          DP World Strengthens Its Support for Adaptive Golf in India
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
          DP World’s commitment to growing golf globally is creating new opportunities for Adaptive Golf in India. Through the DP World India Championship Legacy Fund, a funding commitment equivalent to £10,000 was announced for the Adaptive Golf Alliance Foundation (AGAF) in October 2026.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          The announcement followed a special Adaptive Golf clinic at Delhi Golf Club during the DP World India Championship week, featuring DP World Tour and Ryder Cup winner Shane Lowry and Indian professional golfer Diksha Dagar, alongside AGAF players and coaches.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          The funding will support AGAF’s Discovery Events across India, introducing people with disabilities to golf and creating pathways to structured coaching and competitive participation. It will also strengthen coach development, education and interaction between emerging and established adaptive golfers.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          This marks the third initiative supported by the DP World India Championship Legacy Fund, following the R&amp;A Women in Golf Leadership Foundation Programme in India and grassroots golf initiatives through ZEN Golf and Golf Foundation India.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          Building on DP World’s global association with the DP World Tour and the G4D Tour, this support represents an important step towards expanding access, developing talent and creating sustainable opportunities for people with disabilities to participate and progress in golf.
        </p>

        <div className="pt-3">
          <h2 className="text-2xl md:text-3xl font-quicksand font-semibold text-primary-blue mb-5">
            Featured Video
          </h2>
          <div className="relative w-full bg-black rounded-2xl overflow-hidden shadow-lg" style={{ aspectRatio: '16/9' }}>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/sKEOh7B-bk8"
              title="DP World Strengthens Its Support for Adaptive Golf in India"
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
          News Coverage
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <motion.a
            variants={itemVariants}
            href="https://www.aninews.in/news/sports/others/dp-world-opens-up-new-golf-opportunities-for-specially-abled-people-across-india20261014202803/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col group"
          >
            <div className="relative overflow-hidden bg-gray-100">
              <img
                src={aniNews}
                alt="ANI News article about DP World's support for adaptive golf in India"
                className="w-full h-64 object-cover object-top"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-green mb-2">
                News Article
              </p>
              <h3 className="text-base font-quicksand font-bold text-primary-blue leading-snug mb-2 group-hover:text-primary-green transition-colors duration-200">
                ANI News
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                Read the full coverage of DP World’s support for new golf opportunities for people with disabilities across India.
              </p>
              <p className="mt-4 text-sm font-semibold text-primary-blue group-hover:text-primary-green transition-colors duration-200">
                Read Article →
              </p>
            </div>
          </motion.a>
        </div>
      </div>
    </motion.section>
  </motion.div>
);

export default NewsDPWorldSupport;
