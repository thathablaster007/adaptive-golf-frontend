import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ROUTES } from '../config/navigation';
import CalendarEventEntry from '../components/CalendarEventEntry';
import { PLAYER_STORY_BY_SLUG } from '../data/playerStories';
import agaLogo from '../Logo_proper (2).png';
import heroImage from '../Media3/DDS00036.jpg';
import groupPhoto from '../Media3/DDS00380.jpg';
import secondLogo from '../img16.jpg';
import kgaLogo from '../kga.png';
import secondTournamentGroupPhoto from '../2atg.jpg';
import vishwaPhoto from '../vishwa.jpeg';

const seasonOptions = ['2026'];

const AgaCalendar = () => {
  const [season, setSeason] = useState('2026');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const events = [
    {
      number: '1',
      date: '1 Jun - 3 Jun 2026',
      month: 'June',
      title: 'Indian Golf Open 2026',
      venue: 'Bangalore Golf Club, Karnataka',
      practiceRound: '1st June, 2026',
      status: 'Completed',
      mainLogo: agaLogo,
      partnerLogo: secondLogo,
      partnerLogoAlt: 'Indian Golf Open logo',
      previewImage: groupPhoto,
      previewImageAlt: 'Indian Golf Open group preview',
      winners: [
        {
          name: 'Vishwa Vardhan Bhati',
          photo: vishwaPhoto,
        },
      ],
    },
    {
      number: '2',
      date: '11 & 12 November 2026',
      month: 'November',
      title: '2nd India Adaptive Golf Open 2026',
      venue: 'Karnataka Golf Association',
      practiceRound: '10 November 2026',
      status: 'Completed',
      mainLogo: agaLogo,
      partnerLogo: kgaLogo,
      partnerLogoAlt: 'Karnataka Golf Association logo',
      mainLogoDesktopClassName: 'h-32 w-48 md:h-36 md:w-52 object-contain',
      partnerLogoDesktopClassName: 'h-24 w-32 md:h-28 md:w-36 object-contain',
      previewImage: secondTournamentGroupPhoto,
      previewImageAlt: '2nd India Adaptive Golf Open 2026 group photo',
      winners: [
        {
          name: 'Brig. Rajender Singh Rawat (Retd)',
          category: 'Net Stroke Play',
          photo: PLAYER_STORY_BY_SLUG['rajender-singh-rawat'].faceImage,
        },
        {
          name: 'Nandan Sadanand',
          category: 'Stableford',
          photo: PLAYER_STORY_BY_SLUG['nandan-s'].faceImage,
        },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="font-quicksand bg-white"
    >
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="relative h-[18rem] sm:h-[22rem] md:h-[26rem] bg-gray-900 overflow-hidden"
      >
        <img
          src={heroImage}
          alt="AGA calendar hero"
          className="absolute inset-0 h-full w-full object-cover object-[50%_34%]"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative h-full flex items-end px-4 sm:px-6 lg:px-10 pb-8 sm:pb-10 lg:pb-12">
          <div className="max-w-5xl">
            <p className="mb-3 text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.35em] text-white/80">
              Tournaments
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-quicksand font-semibold tracking-wide text-white">
              AGA Calendar
            </h1>
          </div>
        </div>
      </motion.section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-6 flex w-full flex-col gap-4 bg-[#f3f3f3] px-5 py-4 shadow-sm sm:w-fit sm:flex-row sm:flex-wrap sm:items-center">
            <label htmlFor="season-select" className="text-lg md:text-xl text-gray-800 font-medium">
              Season
            </label>
            <select
              id="season-select"
              value={season}
              onChange={(event) => setSeason(event.target.value)}
              className="w-full rounded-none border border-gray-200 bg-white px-4 py-2 text-base md:text-lg font-semibold text-gray-900 shadow-sm outline-none focus:border-primary-blue sm:min-w-[8rem]"
            >
              {seasonOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden lg:grid grid-cols-[72px_230px_minmax(420px,1fr)_230px_150px] gap-5 px-3 pb-4 text-primary-blue font-semibold text-lg xl:text-xl text-center items-center">
            <div>S.No.</div>
            <div>Date</div>
            <div>Tournament Name</div>
            <div>Winner</div>
            <div>Status</div>
          </div>

          <div className="rounded-none overflow-hidden border-t border-gray-200">
            {events.map((event, index) => (
              <React.Fragment key={event.number}>
                {(index === 0 || events[index - 1].month !== event.month) && (
                  <div className="bg-primary-blue px-6 py-5 text-white text-2xl md:text-3xl font-medium">
                    {event.month}
                  </div>
                )}
                <CalendarEventEntry
                  event={event}
                  season={season}
                  onSelectImage={setSelectedImage}
                />
              </React.Fragment>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to={ROUTES.competition}
              className="inline-flex items-center rounded-xl border border-primary-blue bg-white px-6 py-3 text-primary-blue text-base md:text-lg font-quicksand font-semibold hover:bg-primary-blue hover:text-white transition-colors"
            >
              Back to Competition
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-5xl max-h-[92vh] overflow-hidden rounded-2xl bg-white shadow-2xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white text-xl leading-none"
                aria-label="Close preview"
              >
                ×
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[92vh] w-full object-contain"
                loading="eager"
                decoding="async"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AgaCalendar;