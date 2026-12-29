import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import HeroSlideshow from '../components/HeroSlideshow';
import InstagramFeed from '../components/InstagramFeed';
import { ROUTES } from '../config/navigation';
import ankushHeroImage from '../Ankush Saha.jpeg';
import ranveerHeroImage from '../ranveer.jpeg';
import vishwaHeroImage from '../Vishwa Bhatiya.jpeg';
import nandanFour from '../Nandan (4).jpeg';
import { PLAYER_STORY_BY_SLUG } from '../data/playerStories';
import title2a from '../assets/hero/title-2a.jpg';
import title2b from '../assets/hero/title-2b.jpg';
import title2c from '../assets/hero/title-2c.jpg';
import title2d from '../assets/hero/title-2d.jpg';
import title3a from '../assets/hero/title-3a.jpg';
import title3b from '../assets/hero/title-3b.jpg';
import title3c from '../assets/hero/title-3c.jpg';
import title1BlogCard from '../Title 1.JPG';
import blogImage2 from '../IMG_1883.JPG';
import blogImage3 from '../IMG_0780.jpeg';
import blogImage4 from '../IMG_BLOG4_1.jpg';
import blogAnkush from '../blog_ankush (3).jpeg';
import blogCol from '../BlogCol.jpeg';
import medalGold from '../unnamed.png';
import medalSilver from '../silver_medal.png';
import medalBronze from '../Bronze_medal.png';
import logoBerlin2023 from '../unnamed (4).png';
import logoLosAngeles2015 from '../unnamed (7).png';
import logoAbuDhabi2019 from '../unnamed (5).png';
import logoEnglandGolf from '../unnamed (2).png';
import logoDaikinMadridOpen from '../unnamed (1).png';
import wagrLogo from '../wagr_logo.png';
import csrPartnerLogo from '../unnamed (9).png';
import mediaImpactPartnerLogo from '../Logo Golf & BEYOND.png';
import ranveer2Image from '../ranveer2.jpeg';
import ankushImage from '../ankush.jpeg';
import vishwaImage from '../vishwa.jpeg';
import logoSpecialOlympics from '../sob-1.png';
import logoCzech from '../Czech_logo.png';
import logoMacao from '../macao logo.jpg';
import GolfTrustPartnerLogo from '../Golf_Trust.jpeg';
import mediaImpactPartner2Logo from '../180Golf.png';
import totheteesponderLogo from '../totheteesponder.jpg';
import GoSportsLogo from '../unnamed (10).png';
import blogCol2 from '../Col_Blog2 (3).jpeg';
import logoDunkirk from '../dunkirk.jpg';



const CRITICAL_HERO_IMAGES = [ankushHeroImage, ranveerHeroImage, vishwaHeroImage, nandanFour];

const Homepage = () => {
  const [hasBlogRailStarted, setHasBlogRailStarted] = useState(false);
  const blogPreviewSectionRef = useRef(null);
  const [hasVideoRailStarted, setHasVideoRailStarted] = useState(false);
  const videoPreviewSectionRef = useRef(null);
  const [hasFacesRailStarted, setHasFacesRailStarted] = useState(false);
  const facesPreviewSectionRef = useRef(null);

  useEffect(() => {
    const viewportWidth = window.innerWidth;
    const panelsToPreload = viewportWidth >= 1024 ? 3 : viewportWidth >= 640 ? 2 : 1;
    const criticalImagesForViewport = CRITICAL_HERO_IMAGES.slice(0, panelsToPreload);

    const preloadLinks = criticalImagesForViewport.map((imageSrc, index) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = imageSrc;
      link.setAttribute('fetchpriority', index === 0 ? 'high' : 'auto');
      document.head.appendChild(link);
      return link;
    });

    return () => {
      preloadLinks.forEach((link) => {
        if (document.head.contains(link)) {
          document.head.removeChild(link);
        }
      });
    };
  }, []);

  useEffect(() => {
    if (!blogPreviewSectionRef.current || hasBlogRailStarted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry.isIntersecting) {
          setHasBlogRailStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(blogPreviewSectionRef.current);

    return () => observer.disconnect();
  }, [hasBlogRailStarted]);

  useEffect(() => {
    if (!videoPreviewSectionRef.current || hasVideoRailStarted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry.isIntersecting) {
          setHasVideoRailStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(videoPreviewSectionRef.current);

    return () => observer.disconnect();
  }, [hasVideoRailStarted]);

  useEffect(() => {
    if (!facesPreviewSectionRef.current || hasFacesRailStarted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry.isIntersecting) {
          setHasFacesRailStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(facesPreviewSectionRef.current);

    return () => observer.disconnect();
  }, [hasFacesRailStarted]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const [autoPlayIntervalValue, setAutoPlayIntervalValue] = useState(() => {
    if (typeof window === 'undefined') return 7000;
    const w = window.innerWidth;
    if (w < 640) return 4000;
    if (w < 1024) return 5000;
    return 7000;
  });

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w < 640) setAutoPlayIntervalValue(4000);
      else if (w < 1024) setAutoPlayIntervalValue(5000);
      else setAutoPlayIntervalValue(7000);
    };

    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  // Hero slideshow data
  const nandanName = PLAYER_STORY_BY_SLUG['nandan-s']?.name || 'Nandan S';
  const heroSlides = [
    {
      images: [ankushHeroImage, ranveerHeroImage, vishwaHeroImage, nandanFour],
      desktopStitchedPanelCount: 4,
      imagePositions: ['center 22%', 'center 22%', 'center 20%', 'center 22%'],
      imagePositionsTablet: ['center 22%', 'center 22%', 'center 20%', 'center 22%'],
      imagePositionsMobile: ['center 22%', 'center 22%', 'center 20%', 'center 22%'],
      imagePositionsXs: ['center 22%', 'center 22%', 'center 20%', 'center 22%'],
      imageCaptions: ['Ankush Saha', null, 'Vishwa Vardhan Bhati', nandanName],
      floatingCaption: 'Ranveer Singh Saini',
      floatingCaptionTargetImageIndex: 1,
      topText: 'Experience Golf',
      bottomText: 'Your Way',
      taglines: [],
      showButtons: false,
    },
    {
      images: [title2a, title2b, title2c, title2d],
      imagePositions: ['center center', 'center 68%', 'center 64%', 'center 50%'],
      desktopStitchedPanelCount: 4,
      topText: 'Every swing defines limits',
      bottomText: 'and defines possibility',
      taglines: [],
      showButtons: false,
    },
    {
      images: [title3a, title3b, title3c],
      imagePositions: ['center 22%', 'center 20%', 'center 22%'],
      topText: 'Inclusion Begins',
      bottomText: 'with a Voice',
      taglines: [],
      showButtons: false,
    },
  ];

  const videoPreviewItems = [
    {
      id: 'tJdX54zQCko',
      title: 'Beyond Vision, Beyond Boundaries | An Inclusive Golf Clinic',
      description: 'An inclusive clinic showing how golf can be adapted to welcome visually impaired participants.',
      url: 'https://www.youtube.com/watch?v=tJdX54zQCko',
    },
    {
      id: 'K1NIGlQt2Gw',
      title: '@TheGolfTrustUK Building Skills. Breaking Barriers. Making Golf Inclusive.',
      description: 'The Golf Trust shares how coaching and access help make golf more inclusive.',
      url: 'https://www.youtube.com/watch?v=K1NIGlQt2Gw&t=3s',
    },
    {
      id: '5LJJjyyOEEk',
      title: "Inclusion is not just about opening doors. It's about creating opportunities.",
      description: 'A reminder that inclusion means creating meaningful opportunities to take part.',
      url: 'https://www.youtube.com/watch?v=5LJJjyyOEEk',
    },
    {
      id: 'WPEM40afFfU',
      title: '2nd India Adaptive Golf Open 2026: A shared passion and stronger community',
      description: 'Moments from the 2nd India Adaptive Golf Open and the community around the game.',
      url: 'https://www.youtube.com/watch?v=WPEM40afFfU&t=1s',
    },
    {
      id: 'sKEOh7B-bk8',
      title: 'Adaptive Golf Discovery Clinic | In Collaboration with DP World',
      description: 'A discovery clinic celebrating access to sport and golf for all.',
      url: 'https://www.youtube.com/watch?v=sKEOh7B-bk8&t=3s',
    },
    {
      id: 'BwYduwm4rP0',
      title: 'India Adaptive Open | 1–3 June 2026',
      description: 'Highlights from the first India Adaptive Open, held from 1 to 3 June 2026.',
      url: 'https://www.youtube.com/watch?v=BwYduwm4rP0',
    },
    {
      id: '5WbyuBjvdFM',
      title: 'Can Visually Impaired People Play Golf? | Adaptive Golf Alliance x Golf & Beyond',
      description: 'A conversation about how visually impaired golfers can experience the game.',
      url: 'https://www.youtube.com/watch?v=5WbyuBjvdFM',
    },
    {
      id: '4FLcXSsESt0',
      title: 'He Lost a Limb, Not His Game: Vishwa Bhati on Adaptive Golf',
      description: 'Vishwa Bhati shares his journey and experience playing adaptive golf.',
      url: 'https://www.youtube.com/watch?v=4FLcXSsESt0&t=9s',
    },
    {
      id: '3t9FSG7bjUo',
      title: 'Out of Bounds - Short Film | Real Stories of Adaptive Golf',
      description: 'A short film featuring real stories that change how we see adaptive golf.',
      url: 'https://www.youtube.com/watch?v=3t9FSG7bjUo&t=1s',
    },
    {
      id: 'IOSTp781MVA',
      title: 'He Lost One Hand... But Still Plays Golf | Alok Jain',
      description: 'Alok Jain shares his story of continuing to play golf after losing one hand.',
      url: 'https://www.youtube.com/watch?v=IOSTp781MVA',
    },
  ];
  const loopingVideoPreviewItems = [...videoPreviewItems, ...videoPreviewItems];

  const blogPreviewPosts = [
    {
      id: 'blog-PostCol2',
      title: 'The Day the Wind Had Other Plans: When Preparation Meets the Unpredictable ',
      image: blogCol2,
      path: ROUTES.blogCol2,
    },
    {
      id: 'blog-PostCol',
      title: 'PLEASE SPEAK ',
      image: blogCol,
      path: ROUTES.blogCol,
    },
    {
      id: 'blog-czech-disabled-golf-masters-2026',
      title: 'A Podium Finish That Means So Much More: Ankush Saha’s Remarkable Debut at the Czech Disability Golf Masters 2026',
      image: blogAnkush,
      path: ROUTES.blogCzechDisabledGolfMasters,
    },
    {
      id: 'blog-empowerment',
      title: 'More Than a Game: How Golf Empowers People with Disabilities',
      image: title1BlogCard,
      path: ROUTES.blogEmpowerment,
    },
    {
      id: 'blog-volunteers',
      title: 'The Power of Volunteers: The Heart of Adaptive Sports',
      image: blogImage2,
      path: ROUTES.blogVolunteers,
    },
    {
      id: 'blog-coaching',
      title: 'Adaptive Coaching: How Golf Training is Designed for Different Abilities',
      image: blogImage3,
      path: ROUTES.blogAdaptiveCoaching,
    },
    {
      id: 'blog-beyond-vision',
      title: 'Beyond Vision: How Adaptive Golf Builds Confidence Without Sight',
      image: blogImage4,
      path: ROUTES.blogBeyondVision,
    },
  ];

  const loopingBlogPreviewPosts = [...blogPreviewPosts, ...blogPreviewPosts];

  const facesOfAdaptiveGolf = [
    {
      name: 'Vishwa Vardhan Bhati',
      wagrLogo,
      wagrRank_Gross: 549,
      wagrRank_Nett: 277,
      wagrRank_Stableford: 247,
      medalImage: medalSilver,
      medalAlt: 'Silver medal',
      faceImage: vishwaImage,
      faceImagePosition: 'center 10%',
      achievements: [
        {
          title: 'England Golf',
          logo: logoEnglandGolf,
          logoClassName: 'h-24 w-auto',
        },
        {
          title: 'Daikin Madrid Open',
          logo: logoDaikinMadridOpen,
          logoClassName: 'h-24 w-auto',
        },
        {
          title: 'Czech Disabled Golf Masters 2026',
          logo: logoCzech,
          logoClassName: 'h-24 w-auto',
        },
        {
          title: 'Dunkerque Golf Tournament in Dunkirk, France 2026',
          logo: logoDunkirk,
          logoClassName: 'h-24 w-auto',
        },
      ],
    },
    {
      name: 'Ankush Saha',
      medalImage: medalGold,
      medalAlt: 'Gold medal',
      medalImage2: medalBronze,
      medalAlt2: 'Bronze medal',
      faceImage: ankushImage,
      faceImagePosition: 'center 12%',
      achievements: [
        {
          title: 'Special Olympics World Games Abu Dhabi 2019',
          logo: logoAbuDhabi2019,
          logoClassName: 'h-24 w-auto',
        },
        {
          title: 'Czech Disabled Golf Masters 2026',
          logo: logoCzech,
          logoClassName: 'h-24 w-auto',
        },
      ],
    },
    {
      name: 'Nandan Sadanand',
      medalImage: medalGold,
      medalAlt: 'Gold medal',
      wagrLogo,
      wagrRank_Nett: 636,
      wagrRank_Stableford: 245,
      faceImage: nandanFour,
      faceImagePosition: 'center 12%',
      achievements: [
        {
          title: 'Special Plympics Bharat National Trials',
          logo: logoSpecialOlympics,
          logoClassName: 'h-24 w-auto',
        },
        {
          title: 'Macao Golf Masters Open 2025',
          logo: logoMacao,
          logoClassName: 'h-24 w-auto',
        },
      ],
    },
    {
      name: 'Ranveer Singh Saini',
      medalImage: medalGold,
      medalAlt: 'Gold medal',
      faceImage: ranveer2Image,
      faceImagePosition: 'center 35%',
      achievements: [
        {
          title: 'Special Olympics World Games Berlin 2023',
          logo: logoBerlin2023,
          logoClassName: 'h-24 w-auto',
        },
        {
          title: 'Special Olympics World Games Los Angeles 2015',
          logo: logoLosAngeles2015,
          logoClassName: 'h-20 w-auto',
        },
      ],
    },
    {
      name: 'Brig. Rajender Singh Rawat (Retd.)',
      wagrLogo,
      wagrRank_Gross: 499,
      wagrRank_Nett: 453,
      faceImage: PLAYER_STORY_BY_SLUG['rajender-singh-rawat'].faceImage,
      achievements: [],
    },
    {
      name: 'Col. Ravinder Kumar Chauhan',
      wagrLogo,
      wagrRank_Gross: 580,
      wagrRank_Nett: 483,
      faceImage: PLAYER_STORY_BY_SLUG['col-ravinder-kumar-chauhan'].faceImage,
      achievements: [],
    },
    {
      name: 'Thumbe Sundeep Rao',
      wagrLogo,
      wagrRank_Stableford: 333,
      faceImage: PLAYER_STORY_BY_SLUG['sundeep-rao'].faceImage,
      achievements: [],
    },
    {
      name: 'Moses Chowdari Gorrepati',
      wagrLogo,
      wagrRank_Stableford: 343,
      faceImage: PLAYER_STORY_BY_SLUG['moses-chowdari-gorrepati'].faceImage,
      achievements: [],
    },
    {
      name: 'Kayaan Vijay Marlecha',
      wagrLogo,
      wagrRank_Stableford: 343,
      faceImage: PLAYER_STORY_BY_SLUG['kayaan-vijay'].faceImage,
      achievements: [],
    },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="font-quicksand"
    >
      {/* Hero Slideshow Section */}
      <HeroSlideshow
        slides={heroSlides}
        autoPlay={true}
        autoPlayInterval={autoPlayIntervalValue}
      />

      {/* About AGAF Section */}
      <motion.section variants={itemVariants} className="py-20 bg-[#f2f1ea]">
        <div className="container-custom">
          {/* Title */}
          <motion.div variants={itemVariants} className="text-center mb-10">
            <h2 className="text-5xl font-quicksand text-primary-blue font-bold mb-3">
              Adaptive Golf Alliance Foundation
            </h2>
            <p className="text-xl font-quicksand text-primary-green font-semibold">
              Building pathways. Creating access. Enabling excellence
            </p>
          </motion.div>

          {/* Text Content Above Instagram */}
          <motion.div variants={itemVariants} className="mb-14 px-4 sm:px-8">
            <p className="text-lg text-gray-800 leading-relaxed text-justify max-w-5xl mx-auto">
              Adaptive Golf Alliance Foundation is a registered non-profit organization committed to expanding access to golf for individuals with disabilities. We believe golf is more than a game — it builds confidence, independence, skill and a strong sense of community. Through partnerships with coaches, volunteers, schools and golf facilities, AGAF creates meaningful opportunities for participation at every level — from first swings to competitive play.
            </p>
          </motion.div>

          {/* Instagram and Three Pillars Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <motion.div variants={itemVariants} className="lg:col-span-7">
              <h3 className="text-xl font-quicksand text-primary-blue font-bold mb-5 text-center">
                Latest from Instagram
              </h3>
              <InstagramFeed />
              <a
                href="https://www.instagram.com/adaptivegolfalliance/"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full justify-center font-semibold text-primary-green hover:text-primary-blue"
              >
                Visit @adaptivegolfalliance on Instagram
              </a>
            </motion.div>

            {/* Three Pillars Section */}
            <motion.div variants={itemVariants} className="lg:col-span-5 lg:pt-2">
              <h3 className="text-xl font-quicksand text-primary-blue font-bold mb-10">
                Our mission comes to life through a three-stage pathway:
              </h3>

              <div className="space-y-10">
                {/* Sample */}
                <motion.div variants={itemVariants} className="border-l-4 border-cta-gold pl-5">
                  <h4 className="text-xl font-quicksand text-primary-green font-bold mb-2">
                    Sample
                  </h4>
                  <p className="text-base text-gray-800 leading-relaxed">
                    We introduce individuals to golf in a supportive, accessible environment where they can learn foundational skills, build confidence and discover their potential.
                  </p>
                </motion.div>

                {/* Practice */}
                <motion.div variants={itemVariants} className="border-l-4 border-cta-gold pl-5">
                  <h4 className="text-xl font-quicksand text-primary-green font-bold mb-2">
                    Practice
                  </h4>
                  <p className="text-base text-gray-800 leading-relaxed">
                    We expand access to inclusive clinics and on-course experiences that strengthen skills, foster independence and deepen engagement in the game.
                  </p>
                </motion.div>

                {/* Compete */}
                <motion.div variants={itemVariants} className="border-l-4 border-cta-gold pl-5">
                  <h4 className="text-xl font-quicksand text-primary-green font-bold mb-2">
                    Compete
                  </h4>
                  <p className="text-base text-gray-800 leading-relaxed">
                    We create pathways to competitive play through adaptive tournaments and performance opportunities that empower athletes to excel.
                  </p>
                </motion.div>
              </div>

              <motion.div variants={itemVariants} className="mt-10 lg:mt-[5.5rem]">
                <Link
                  to={ROUTES.whatIsAdaptiveGolf}
                  className="inline-flex items-center justify-center rounded-xl bg-primary-green px-7 py-3 text-base text-white font-quicksand font-semibold shadow-md hover:bg-opacity-90 transition-colors duration-300"
                >
                  What is Adaptive Golf?
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Faces of Adaptive Golf Section */}
      <motion.section variants={itemVariants} className="py-10 md:py-12 bg-[#e8ede6]">
        <div className="container-custom" ref={facesPreviewSectionRef}>
          <motion.div variants={itemVariants} className="text-center mb-7 md:mb-8">
            <h2 className="text-4xl md:text-5xl font-quicksand text-primary-blue font-bold mb-3">
              Faces of Adaptive Golf
            </h2>
            <p className="text-lg md:text-xl font-quicksand text-primary-green font-semibold">
              Celebrating the journeys, achievements and spirit of our athletes.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className={`faces-preview-marquee group rounded-2xl border border-primary-blue/25 bg-[#f8f7f1] p-3 md:p-4 shadow-lg ${hasFacesRailStarted ? 'is-running' : ''}`}
          >
            <div className="faces-preview-track">
              {[false, true].map((isDuplicate) => (
                <div
                  key={isDuplicate ? 'duplicate' : 'original'}
                  className="faces-preview-panel"
                  aria-hidden={isDuplicate}
                >
                  <table className="faces-preview-table w-full min-w-[980px] border-collapse">
                    <thead>
                      <tr className="border-b-4 border-primary-blue/70">
                        {facesOfAdaptiveGolf.map((athlete) => (
                          <th
                            key={athlete.name}
                            className="px-6 py-4 align-top border-r-4 border-primary-blue/70"
                          >
                            <div className="flex flex-col items-center justify-start gap-3">
                              <div className="flex items-start justify-center gap-3">
                                <div className="flex flex-col items-center gap-1">
                                  {athlete.medalImage ? (
                                    <img
                                      src={athlete.medalImage}
                                      alt={athlete.medalAlt}
                                      className={`h-20 w-20 object-contain ${athlete.medalClassName || ''}`.trim()}
                                      loading="lazy"
                                      decoding="async"
                                      fetchPriority="low"
                                    />
                                  ) : null}
                                  {athlete.medalImage2 ? (
                                    <img
                                      src={athlete.medalImage2}
                                      alt={athlete.medalAlt2}
                                      className={`h-20 w-20 object-contain ${athlete.medalClassName || ''}`.trim()}
                                      loading="lazy"
                                      decoding="async"
                                      fetchPriority="low"
                                    />
                                  ) : null}
                                </div>
                                <span className="text-4xl md:text-5xl font-quicksand font-bold text-primary-blue leading-tight">
                                  {athlete.name}
                                </span>
                              </div>

                              {athlete.wagrLogo ? (
                                <div className="flex items-center gap-3 rounded-xl border border-primary-blue/20 bg-white/70 px-3 py-2">
                                  <img
                                    src={athlete.wagrLogo}
                                    alt="World Amateur Golf Ranking"
                                    className="h-10 w-auto"
                                    loading="lazy"
                                    decoding="async"
                                    fetchPriority="low"
                                  />
                                  <span className="text-base font-quicksand font-bold text-primary-blue">
                                    {athlete.wagrRank_Gross && <>Rank Gross: {athlete.wagrRank_Gross}<br /></>}
                                    {athlete.wagrRank_Nett && <>Rank Nett: {athlete.wagrRank_Nett}<br /></>}
                                    {athlete.wagrRank_Stableford && <>Rank Stableford: {athlete.wagrRank_Stableford}</>}
                                  </span>
                                </div>
                              ) : null}
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t-4 border-primary-blue/70">
                        {facesOfAdaptiveGolf.map((athlete) => (
                          <td
                            key={`${athlete.name}-portrait`}
                            className="px-4 py-5 align-top border-r-4 border-primary-blue/70"
                          >
                            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-xl shadow-lg">
                              <img
                                src={athlete.faceImage}
                                alt={athlete.name}
                                className="w-full h-[340px] object-cover"
                                style={{ objectPosition: athlete.faceImagePosition || 'center' }}
                                loading="lazy"
                                decoding="async"
                                fetchPriority="low"
                              />
                            </div>
                          </td>
                        ))}
                      </tr>
                      <tr className="border-t-4 border-primary-blue/70">
                        {facesOfAdaptiveGolf.map((athlete) => (
                          <td
                            key={`${athlete.name}-achievements`}
                            className="px-6 py-4 align-top border-r-4 border-primary-blue/70"
                          >
                            <div className="flex flex-wrap items-center justify-center gap-5">
                              {athlete.achievements?.map((achievement) => (
                                <div key={achievement.title} className="flex flex-col items-center gap-2">
                                  <img
                                    src={achievement.logo}
                                    alt={achievement.title}
                                    className={`${achievement.logoClassName} object-contain`}
                                    loading="lazy"
                                    decoding="async"
                                    fetchPriority="low"
                                  />
                                </div>
                              ))}
                            </div>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Adaptive Golf Videos */}
      <motion.section
        variants={itemVariants}
        ref={videoPreviewSectionRef}
        className="py-14 md:py-16 bg-gray-200"
      >
        <div className="container-custom overflow-hidden">
          <div className={`video-preview-marquee group ${hasVideoRailStarted ? 'is-running' : ''}`}>
            <div className="video-preview-track">
              {loopingVideoPreviewItems.map((video, index) => (
                <a
                  key={`${video.id}-${index}`}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={index >= videoPreviewItems.length ? -1 : undefined}
                  aria-hidden={index >= videoPreviewItems.length}
                  aria-label={`Watch ${video.title} on YouTube`}
                  className="video-preview-card group/card"
                >
                  <article className="h-full overflow-hidden rounded-2xl bg-white shadow-md transition-transform duration-300 group-hover/card:-translate-y-1">
                    <div className="relative h-64 overflow-hidden bg-gray-300 sm:h-72 lg:h-80">
                      <img
                        src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover/card:bg-black/30">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-primary-blue shadow-lg">
                          <svg className="ml-1 h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                      </span>
                    </div>
                    <div className="flex h-[200px] flex-col p-5 sm:p-6">
                      <h3 className="video-preview-title text-xl font-quicksand font-bold text-primary-blue leading-snug">
                        {video.title}
                      </h3>
                      <p className="video-preview-description mt-3 text-base text-gray-700 leading-relaxed">
                        {video.description}
                      </p>
                      <span className="mt-auto pt-3 text-sm font-semibold text-primary-green">Watch on YouTube ↗</span>
                    </div>
                  </article>
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Blog Preview Section */}
      <motion.section
        variants={itemVariants}
        ref={blogPreviewSectionRef}
        className="py-14 md:py-16 bg-[#f2f1ea]"
      >
        <div className="container-custom">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-16 items-start">
            <motion.div variants={itemVariants} className="xl:col-span-4 h-full flex flex-col justify-center gap-8">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-quicksand font-semibold text-primary-blue leading-[1.14]">
                We love sharing
                <span className="block">adaptive golf <span className="text-primary-green">insights</span>,</span>
                <span className="block"><span className="text-primary-green">experiences</span> and <span className="text-primary-green">stories</span>.</span>
              </h2>

              <p className="text-gray-700 text-base leading-relaxed max-w-xl">
                Discover journeys, insights and voices that celebrate ability, resilience and inclusion through golf.
              </p>

              <Link to={ROUTES.blog}>
                <Button variant="primary" size="lg" className="bg-primary-green hover:bg-opacity-90 text-white text-xl md:text-2xl text-left min-w-[130px] px-6 md:px-8 py-3 md:py-4 rounded-xl">
                  Read More
                </Button>
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="xl:col-span-8 overflow-hidden">
              <div className={`blog-preview-marquee group ${hasBlogRailStarted ? 'is-running' : ''}`}>
                <div className="blog-preview-track">
                  {loopingBlogPreviewPosts.map((post, index) => (
                    <Link key={`${post.id}-${index}`} to={post.path} className="group/card block blog-preview-card">
                      <article className="h-full">
                        <div className="overflow-hidden rounded-2xl shadow-md h-[320px] sm:h-[380px] md:h-[420px] bg-gray-300">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                            loading="lazy"
                            decoding="async"
                            fetchPriority="low"
                          />
                        </div>
                        <h3 className="text-xl md:text-2xl font-quicksand text-primary-blue leading-snug mt-5 group-hover/card:text-primary-green transition-colors duration-300">
                          {post.title}
                        </h3>
                      </article>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section variants={itemVariants} className="py-12 md:py-16 bg-[#e8ede6]">
        <div className="container-custom max-w-7xl">
          <div className="flex flex-col h-full">
            <h2 className="text-3xl md:text-4xl font-quicksand font-bold text-primary-blue mb-6 text-center">
              Capacity Building & Ecosystem Development Partner
            </h2>
            <div className="rounded-2xl border border-primary-green/25 bg-white/90 p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center max-w-md mx-auto w-full">
              <img
                src={GoSportsLogo}
                alt="Go Sports Logo"
                className="w-full h-20 md:h-24 object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* CSR & Media Partners Section */}
      <motion.section variants={itemVariants} className="py-12 md:py-16 bg-[#f2f1ea]">
        <div className="container-custom max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
            {/* International Relations Partner */}
            <div className="flex flex-col h-full">
              <h2 className="text-3xl md:text-4xl font-quicksand font-bold text-primary-blue mb-6 text-center">
                International Relations Partner
              </h2>
              <div className="rounded-2xl border border-primary-green/25 bg-white/90 p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center max-w-md mx-auto w-full">
                <img
                  src={GolfTrustPartnerLogo}
                  alt="International Relations Partner"
                  className="w-full h-20 md:h-24 object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>


            {/* CSR Partner */}
            <div className="flex flex-col h-full">
              <h2 className="text-3xl md:text-4xl font-quicksand font-bold text-primary-blue mb-6 text-center">
                CSR Partner
              </h2>
              <div className="rounded-2xl border border-primary-green/25 bg-white/90 p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center max-w-md mx-auto w-full">
                <img
                  src={csrPartnerLogo}
                  alt="CSR Partner"
                  className="w-full h-20 md:h-24 object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* International & Community Partners Section */}
      <motion.section variants={itemVariants} className="py-12 md:py-16 bg-[#f2f1ea]">
        <div className="container-custom max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
            {/* Media Partner */}
            <div className="flex flex-col h-full">
              <h2 className="text-3xl md:text-4xl font-quicksand font-bold text-primary-blue mb-6 text-center">
                Media Partner
              </h2>
              <div className="rounded-2xl border border-primary-green/25 bg-white/90 p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center max-w-md mx-auto w-full">
                <img
                  src={mediaImpactPartnerLogo}
                  alt="Media Impact Partner"
                  className="w-full h-20 md:h-24 object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>


            {/* Community Partner */}
            <div className="flex flex-col h-full">
              <h2 className="text-3xl md:text-4xl font-quicksand font-bold text-primary-blue mb-6 text-center">
                Community Partner
              </h2>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
                <div className="rounded-2xl border border-primary-green/25 bg-white/90 p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center">
                  <img
                    src={totheteesponderLogo}
                    alt="Community Partner"
                    className="w-full h-20 md:h-24 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="rounded-2xl border border-primary-green/25 bg-white/90 p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center">
                  <img
                    src={mediaImpactPartner2Logo}
                    alt="Media Impact Partner 2"
                    className="w-full h-20 md:h-24 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>


      {/* Together We Create Access Section - Banner CTA */}
      <motion.section
        variants={itemVariants}
        className="bg-white"
      >
        <div className="relative overflow-hidden bg-gradient-to-r from-primary-blue via-primary-green to-primary-blue px-6 py-16 sm:px-10 md:py-20 min-h-[410px] text-white">
          <div className="absolute inset-y-0 left-4 hidden md:block pointer-events-none select-none">
            <p className="text-[7rem] leading-[0.85] font-quicksand font-bold uppercase tracking-tight text-white/10">
              CREATE
              <br />
              ACCESS
            </p>
          </div>

          <motion.div variants={itemVariants} className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-6xl font-quicksand font-bold">
              <span className="text-white">Together, We</span>
              <span className="block text-accent-lime">Create Access</span>
            </h2>

            <p className="text-2xl md:text-3xl font-quicksand font-semibold text-white">
              #GolfWithoutLimits
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                to={ROUTES.getInvolved}
                className="inline-flex items-center justify-center rounded-[0.75rem] bg-cta-gold px-10 py-4 text-xl font-quicksand font-bold uppercase tracking-wide text-primary-blue shadow-lg hover:brightness-105 transition-all duration-300"
              >
                Get Involved
              </Link>

              <Link
                to={ROUTES.donate}
                className="inline-flex items-center justify-center rounded-[0.75rem] bg-cta-gold px-10 py-4 text-xl font-quicksand font-bold uppercase tracking-wide text-primary-blue shadow-lg hover:brightness-105 transition-all duration-300"
              >
                Donate
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>


    </motion.div>
  );
};

export default Homepage;
