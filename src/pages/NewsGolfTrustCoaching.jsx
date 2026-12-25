import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { ROUTES } from '../config/navigation';
import golfTrustNews from '../golf trust news.png';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38 } },
};

const NewsGolfTrustCoaching = () => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={containerVariants}
    className="font-quicksand"
  >
    <motion.section variants={itemVariants} className="section-padding bg-[#f2f1ea]">
      <div className="container-custom max-w-5xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-quicksand font-semibold text-primary-blue leading-tight mb-8">
          Building Coaching Capabilities for Adaptive Golf in India – A Partnership with The Golf Trust, UK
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
          The Adaptive Golf Alliance Foundation (AGAF), in partnership with The Golf Trust, UK, conducted India’s first Adaptive Golf Coach Education Programme at Bangalore Golf Club on 15–16 November 2026, as part of the club’s 150th-anniversary outreach initiatives.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          The two-day programme brought together 28 coaches from different parts of India for specialised training in inclusive golf instruction. Led by The Golf Trust’s coaching team, the programme combined classroom learning with supervised, hands-on coaching, equipping coaches with the knowledge and skills to work with golfers with different disabilities.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          The programme also extended beyond coach education. Through a wider five-day outreach initiative, AGAF and The Golf Trust reached approximately 200 individuals with disabilities. Participants represented different disability groups, including intellectual disabilities, visual impairment and physical disabilities, including wheelchair users. The outreach also involved engagement with organisations working with persons with disabilities, including Enable India, Aryan Care Foundation, Akshada Foundation and the Association for Persons with Disabilities.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          The visiting Golf Trust team included CEO Cae Menai-Davis, Chief Coach Adam Baker, CFO Peter Allen and India Initiative Head Deepak Jhaj.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          This initiative marks an important step in AGAF’s efforts to build a strong foundation for Adaptive Golf in India. By developing a network of trained coaches and working with organisations serving people with disabilities, the Foundation aims to create sustainable opportunities for individuals to discover golf, develop their skills and progress towards competitive participation.
        </p>

        <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
          The programme builds on AGAF’s Sample, Practice, Compete pathway and its ongoing efforts to develop an inclusive and structured Adaptive Golf ecosystem across India.
        </p>

        <div className="pt-3">
          <h2 className="text-2xl md:text-3xl font-quicksand font-semibold text-primary-blue mb-5">
            Featured Video
          </h2>
          <div className="relative w-full bg-black rounded-2xl overflow-hidden shadow-lg" style={{ aspectRatio: '16/9' }}>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/K1NIGlQt2Gw"
              title="Adaptive Golf Coach Education Programme with The Golf Trust"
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
            href="https://www.instagram.com/p/Df6mb61IwAW/?hl=en&img_index=1"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col group"
          >
            <div className="relative overflow-hidden bg-gray-100">
              <img
                src={golfTrustNews}
                alt="News coverage of the Adaptive Golf Coach Education Programme with The Golf Trust"
                className="w-full h-64 object-cover object-top"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-green mb-2">
                News Article
              </p>
              <h3 className="text-base font-quicksand font-bold text-primary-blue leading-snug mb-2 group-hover:text-primary-green transition-colors duration-200">
                Instagram Coverage
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                View the news outlet’s post about the programme and partnership with The Golf Trust, UK.
              </p>
              <p className="mt-4 text-sm font-semibold text-primary-blue group-hover:text-primary-green transition-colors duration-200">
                View Post →
              </p>
            </div>
          </motion.a>
        </div>
      </div>
    </motion.section>
  </motion.div>
);

export default NewsGolfTrustCoaching;
