import React, { useState } from 'react';
import { motion } from 'framer-motion';
import assessorImage from '../asseser.jpeg';
import anandImage from '../anand.jpeg';
import prakashImage from '../prakash.jpeg';
import revannaImage from '../revanna.jpeg';
import BalakrishnanImage from '../Balakrishnan S.jpeg';
import rakeshImage from '../Rakesh (2).jpeg';
import rakeshCoachingImageOne from '../Rakesh.jpeg';
import rakeshCoachingImageTwo from '../Rakesh (1).jpeg';
import prakashCoachingImageOne from '../prakash m (g) (1).jpeg';
import prakashCoachingImageTwo from '../prakash m (g) (2).jpeg';
import prakashCoachingImageThree from '../prakash m g.jpeg';
import babuImage from '../babu  (2).jpeg';
import babuCoachingImage from '../babu  (1).jpeg';
import babuNewCoachingImage from '../babu s new.jpeg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const TeamContent = () => {
  const [isBioOpen, setIsBioOpen] = useState(false);
  const [isRakeshBioOpen, setIsRakeshBioOpen] = useState(false);
  const [isPrakashBioOpen, setIsPrakashBioOpen] = useState(false);
  const [isBabuBioOpen, setIsBabuBioOpen] = useState(false);
  const [isAnandBioOpen, setIsAnandBioOpen] = useState(false);
  const coachingTeam = [
    {
      name: 'Anand M',
      image: anandImage,
      isBio: true,
      onBioClick: () => setIsAnandBioOpen(true),
    },
    {
      name: 'Prakash M',
      title: 'EDGA Sampler Coach',
      image: prakashImage,
      course: 'Hyderabad Golf Club, Telangana',
      imagePosition: 'center top',
      imageTransform: 'translateY(-36px) scale(1.05)',
      isBio: true,
      onBioClick: () => setIsPrakashBioOpen(true),
    },
    {
      name: 'Revanna B',
      image: revannaImage,
      isBio: true,
    },

    {
      name: 'Rakesh G',
      image: rakeshImage,
      isBio: true,
      onBioClick: () => setIsRakeshBioOpen(true),
    },
    {
      name: 'Babu S',
      image: babuImage,
      isBio: true,
      onBioClick: () => setIsBabuBioOpen(true),
    },
    ...[
      'Anup Singh',
      'Lt Col Bipra Das Saha',
      'Kiran Kumar A',
      'Siya Manna',
      'Manju BH',
      'Raja BR',
      'CS Madhusudan',
      'Abhishek Jha',
      'Col Ajay Kandpal',
      'Yashodhara Bhalotia',
      'S Sridhar',
      'Rahul Kumar',
      'Subramani Kunju',
      'Sameer',
      'Aryan Surya',
      'Harikumar S',
      'Shrikanta',
    ].map((name) => ({ name, isPlaceholder: true })),
    {
      name: 'Balakrishnan S (Ajay)',
      image: BalakrishnanImage,
      isBio: true,
    },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants} className="font-quicksand">
      <motion.section variants={itemVariants} className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl md:text-5xl font-quicksand font-bold text-primary-blue mb-10 text-center">AGAF Team</h2>
          <p className="text-center text-lg md:text-xl text-primary-green font-quicksand font-semibold -mt-6 mb-10">
            Together we make a difference
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-white border border-gray-200 p-8 shadow-sm">
              <h3 className="text-2xl md:text-3xl font-quicksand font-bold text-primary-green mb-4">Eligibility Assessment Team</h3>
              <p className="text-lg text-gray-800 leading-relaxed">
                Adaptive Golf Alliance implements a structured eligibility and classification system to ensure fair and equitable participation for golfers with disabilities. Our trained assessors evaluate functional ability in alignment with international standards, supporting integrity, inclusion, and competitive balance across all events.
              </p>

              <div className="mt-6">
                <img
                  src={assessorImage}
                  alt="Dr. A. S. Gautham"
                  className="w-40 h-40 md:w-44 md:h-44 rounded-xl object-cover border border-gray-200 shadow-sm"
                  loading="lazy"
                  decoding="async"
                />
                <p className="mt-3 text-base font-quicksand font-semibold text-primary-blue">Dr. A. S. Gautham (PT)</p>
                <button
                  type="button"
                  onClick={() => setIsBioOpen(true)}
                  className="mt-1 text-primary-blue underline decoration-primary-blue/40 underline-offset-4 hover:text-primary-green"
                >
                  Bio
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-gray-200 p-8 shadow-sm">
              <h3 className="text-2xl md:text-3xl font-quicksand font-bold text-primary-green mb-4">AGAF&apos;s Core Coaching Team</h3>
              <p className="text-lg text-gray-800 leading-relaxed mb-6">
                Our certified adaptive golf coaches specialize in individualized instruction, ensuring every golfer receives tailored support to develop skill, confidence, and competitive readiness.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {coachingTeam.map((coach) => (
                  <div key={coach.name} className={coach.isBio || coach.isPlaceholder ? '' : 'group [perspective:1200px]'}>
                    <div className={`relative h-72 w-full rounded-2xl ${coach.isBio || coach.isPlaceholder ? '' : '[transform-style:preserve-3d] transition-transform duration-500 group-hover:[transform:rotateY(180deg)]'}`}>
                      <div className="absolute inset-0 rounded-2xl overflow-hidden border border-primary-blue/15 shadow-sm [backface-visibility:hidden] bg-[#f4f6fa]">
                        {coach.isPlaceholder ? (
                          <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#f7f9ef] to-[#eef4ea] px-5 text-center">
                            <p className="text-2xl font-quicksand font-bold text-primary-blue">{coach.name}</p>
                          </div>
                        ) : (
                          <>
                            <img
                              src={coach.image}
                              alt={coach.name}
                              className="h-full w-full object-cover"
                              style={{
                                objectPosition: coach.imagePosition || 'center top',
                                transform: coach.imageTransform || 'none',
                              }}
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="absolute inset-x-3 bottom-3 bg-white/95 rounded-lg px-3 py-2 text-center border border-primary-blue/10">
                              <p className="text-lg font-quicksand font-bold text-primary-blue leading-tight">{coach.name}</p>
                              {coach.isBio && coach.onBioClick ? (
                                <button
                                  type="button"
                                  onClick={coach.onBioClick}
                                  className="mt-0.5 text-sm font-quicksand font-semibold text-primary-blue underline decoration-primary-blue/40 underline-offset-2 hover:text-primary-green"
                                >
                                  Bio
                                </button>
                              ) : coach.isBio ? (
                                <p className="mt-0.5 text-sm font-quicksand font-semibold text-primary-blue underline decoration-primary-blue/40 underline-offset-2">
                                  Bio
                                </p>
                              ) : (
                                <p className="text-sm font-quicksand font-semibold text-primary-green mt-0.5">{coach.title}</p>
                              )}
                            </div>
                          </>
                        )}
                      </div>

                      {!coach.isBio && !coach.isPlaceholder && (
                        <div className="absolute inset-0 rounded-2xl border border-primary-green/25 bg-gradient-to-br from-[#f7f9ef] to-[#eef4ea] p-5 shadow-sm [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col items-center justify-center text-center">
                          <p className="text-2xl font-quicksand font-bold text-primary-blue mb-2">{coach.name}</p>
                          <p className="text-base font-quicksand font-semibold text-primary-green mb-4">{coach.title}</p>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {coach.course}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {isBioOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <button
                type="button"
                aria-label="Close bio"
                onClick={() => setIsBioOpen(false)}
                className="absolute inset-0 bg-black/50"
              />

              <div className="relative w-full max-w-4xl max-h-[88svh] overflow-y-auto rounded-xl bg-white shadow-2xl border border-primary-blue/20">
                <div className="sticky top-0 bg-primary-blue text-white px-5 py-4 flex items-center justify-between">
                  <h4 className="text-2xl font-quicksand font-bold">Bio for Dr. A. S. Gautham</h4>
                  <button
                    type="button"
                    onClick={() => setIsBioOpen(false)}
                    className="text-3xl leading-none opacity-90 hover:opacity-100"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>

                <div className="p-6 md:p-8 space-y-5 text-gray-800">
                  <h5 className="text-3xl font-quicksand font-bold text-primary-blue">Dr. A. S. Gautham (PT)</h5>

                  <div className="space-y-1 text-lg leading-relaxed">
                    <p>Sports Physiotherapist</p>
                    <p>Associate Professor, Prudence College of Physiotherapy</p>
                    <p>APA Sports Physiotherapy Level 1 (Australia)</p>
                    <p>Reg No: MIAP L-18440</p>
                  </div>

                  <p className="text-lg leading-relaxed">
                    Dr. Gautham A. S. is an accomplished Associate Professor and Sports Medicine Physiotherapist with over 15 years of clinical, academic, and on-field experience. Based in Bangalore, he runs specialized sports medicine clinics focused on advanced rehabilitation, injury management, and performance enhancement.
                  </p>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-2">Professional Highlights</p>
                    <ul className="list-disc pl-6 space-y-1 text-lg leading-relaxed">
                      <li>Certified in Sports Medicine by BCCI (SSSM Level 1)</li>
                      <li>APA-registered Sports Therapist (Australia)</li>
                      <li>National Assessor for India&apos;s Para Golfers</li>
                    </ul>
                  </div>

                  <p className="text-lg leading-relaxed">
                    He has also treated high-profile public personalities and athletes, and is recognized for combining research, teaching, and elite sports exposure to advance athlete rehabilitation and inclusive sports excellence in India.
                  </p>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setIsBioOpen(false)}
                      className="px-5 py-2.5 rounded-lg bg-primary-blue text-white font-quicksand font-semibold hover:bg-primary-green transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isRakeshBioOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <button
                type="button"
                aria-label="Close Rakesh G bio"
                onClick={() => setIsRakeshBioOpen(false)}
                className="absolute inset-0 bg-black/50"
              />

              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="rakesh-bio-title"
                className="relative w-full max-w-4xl max-h-[88svh] overflow-y-auto rounded-xl bg-white shadow-2xl border border-primary-blue/20"
              >
                <div className="sticky top-0 bg-primary-blue text-white px-5 py-4 flex items-center justify-between">
                  <h4 id="rakesh-bio-title" className="text-2xl font-quicksand font-bold">Bio for Rakesh G</h4>
                  <button
                    type="button"
                    onClick={() => setIsRakeshBioOpen(false)}
                    className="text-3xl leading-none opacity-90 hover:opacity-100"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>

                <div className="p-6 md:p-8 space-y-5 text-gray-800">
                  <div>
                    <h5 className="text-3xl font-quicksand font-bold text-primary-blue">Rakesh G</h5>
                    <p className="mt-1 text-lg font-semibold text-primary-green">
                      Professional Golf Coach | Mysore, Karnataka
                    </p>
                  </div>

                  <p className="text-lg leading-relaxed">
                    Rakesh G is an NGAI-certified golf coach and professional golfer whose golfing journey began as a caddie in 2010. After competing in IGU amateur tournaments from 2018, he turned professional in 2021. He currently coaches at Jayachamaraja Wadiyar Golf Club (JWGC), Mysore, working with beginners, junior golfers and low-handicap players.
                  </p>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-2">Professional Highlights</p>
                    <ul className="list-disc pl-6 space-y-1 text-lg leading-relaxed">
                      <li>NGAI-certified Golf Coach</li>
                      <li>Professional golfer since 2021</li>
                      <li>Coach at Jayachamaraja Wadiyar Golf Club, Mysore</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-2">
                      Adaptive Golf (G4D) – Coaching Programmes
                    </p>
                    <ul className="list-disc pl-6 space-y-1 text-lg leading-relaxed">
                      <li>EDGA Sampler Coach Programme</li>
                      <li>Inclusive Golf Coach Education Programme by The Golf Trust, UK</li>
                    </ul>
                  </div>

                  <p className="text-lg leading-relaxed">
                    His training in inclusive golf coaching has strengthened his belief that golf should be accessible to everyone, regardless of ability. He is passionate about contributing to the growth of adaptive golf and creating more opportunities for persons with disabilities to experience and enjoy the game.
                  </p>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-3">Gallery</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <img
                        src={rakeshCoachingImageOne}
                        alt="Rakesh G coaching golfers"
                        className="w-full h-64 rounded-xl object-cover border border-gray-200 shadow-sm"
                        loading="lazy"
                        decoding="async"
                      />
                      <img
                        src={rakeshCoachingImageTwo}
                        alt="Rakesh G coaching golfers"
                        className="w-full h-64 rounded-xl object-cover border border-gray-200 shadow-sm"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setIsRakeshBioOpen(false)}
                      className="px-5 py-2.5 rounded-lg bg-primary-blue text-white font-quicksand font-semibold hover:bg-primary-green transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isPrakashBioOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <button
                type="button"
                aria-label="Close Prakash M bio"
                onClick={() => setIsPrakashBioOpen(false)}
                className="absolute inset-0 bg-black/50"
              />

              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="prakash-bio-title"
                className="relative w-full max-w-4xl max-h-[88svh] overflow-y-auto rounded-xl bg-white shadow-2xl border border-primary-blue/20"
              >
                <div className="sticky top-0 bg-primary-blue text-white px-5 py-4 flex items-center justify-between">
                  <h4 id="prakash-bio-title" className="text-2xl font-quicksand font-bold">Bio for Prakash M</h4>
                  <button
                    type="button"
                    onClick={() => setIsPrakashBioOpen(false)}
                    className="text-3xl leading-none opacity-90 hover:opacity-100"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>

                <div className="p-6 md:p-8 space-y-5 text-gray-800">
                  <div>
                    <h5 className="text-3xl font-quicksand font-bold text-primary-blue">Prakash M</h5>
                    <p className="mt-1 text-lg font-semibold text-primary-green">
                      Golf Coach | Hyderabad, Telangana
                    </p>
                  </div>

                  <p className="text-lg leading-relaxed">
                    Prakash M began his golfing journey at Jayachamaraja Wadiyar Golf Club (JWGC), Mysore, at the age of 15. With extensive experience in the game, he played as a professional golfer for 7–8 years before moving into coaching. He has been teaching golf for 16 years and has been associated with Hyderabad Golf Club (HGA) since 2013. He currently holds a B-Certification from the National Golf Academy of India (NGAI).
                  </p>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-2">Professional Highlights</p>
                    <ul className="list-disc pl-6 space-y-1 text-lg leading-relaxed">
                      <li>NGAI B-Certified Golf Instructor</li>
                      <li>7–8 years of experience as a professional golfer</li>
                      <li>16 years of golf coaching experience</li>
                      <li>Golf Coach at Hyderabad Golf Club since 2013</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-2">
                      Adaptive Golf (G4D) – Coaching Programmes
                    </p>
                    <ul className="list-disc pl-6 space-y-1 text-lg leading-relaxed">
                      <li>EDGA Sampler Coach Programme</li>
                      <li>Inclusive Golf Coach Education Programme by The Golf Trust, UK</li>
                    </ul>
                  </div>

                  <p className="text-lg leading-relaxed">
                    His exposure to adaptive golf has further strengthened his enthusiasm for inclusive coaching, and he looks forward to making golf accessible and enjoyable for everyone, regardless of ability.
                  </p>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-3">Gallery</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <img
                        src={prakashCoachingImageOne}
                        alt="Prakash M coaching golfers"
                        className="w-full h-64 rounded-xl object-cover border border-gray-200 shadow-sm"
                        loading="lazy"
                        decoding="async"
                      />
                      <img
                        src={prakashCoachingImageTwo}
                        alt="Prakash M coaching golfers"
                        className="w-full h-64 rounded-xl object-cover border border-gray-200 shadow-sm"
                        loading="lazy"
                        decoding="async"
                      />
                      <img
                        src={prakashCoachingImageThree}
                        alt="Prakash M coaching golfers"
                        className="w-full h-64 rounded-xl object-cover border border-gray-200 shadow-sm"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setIsPrakashBioOpen(false)}
                      className="px-5 py-2.5 rounded-lg bg-primary-blue text-white font-quicksand font-semibold hover:bg-primary-green transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isBabuBioOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <button
                type="button"
                aria-label="Close Babu bio"
                onClick={() => setIsBabuBioOpen(false)}
                className="absolute inset-0 bg-black/50"
              />

              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="babu-bio-title"
                className="relative w-full max-w-4xl max-h-[88svh] overflow-y-auto rounded-xl bg-white shadow-2xl border border-primary-blue/20"
              >
                <div className="sticky top-0 bg-primary-blue text-white px-5 py-4 flex items-center justify-between">
                  <h4 id="babu-bio-title" className="text-2xl font-quicksand font-bold">Bio for Babu S</h4>
                  <button
                    type="button"
                    onClick={() => setIsBabuBioOpen(false)}
                    className="text-3xl leading-none opacity-90 hover:opacity-100"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>

                <div className="p-6 md:p-8 space-y-5 text-gray-800">
                  <div>
                    <h5 className="text-3xl font-quicksand font-bold text-primary-blue">Babu S</h5>
                    <p className="mt-1 text-lg font-semibold text-primary-green">Golf Coach | TISB School</p>
                  </div>

                  <p className="text-lg leading-relaxed">
                    Babu S is currently coaching at TISB School and is passionate about making golf more inclusive and accessible.
                  </p>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-2">
                      Adaptive Golf (G4D) - Coaching Programmes
                    </p>
                    <ul className="list-disc pl-6 space-y-1 text-lg leading-relaxed">
                      <li>EDGA Sampler Coach Programme</li>
                      <li>Inclusive Golf Coach Education Programme by The Golf Trust, UK</li>
                    </ul>
                  </div>

                  <p className="text-lg leading-relaxed">
                    His training has transformed his approach to coaching, giving him greater confidence in adapting the game to different needs. He is committed to making golf welcoming and accessible to everyone.
                  </p>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-3">Gallery</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <img
                        src={babuCoachingImage}
                        alt="Babu coaching a golfer"
                        className="w-full h-auto max-h-[28rem] rounded-xl object-contain bg-gray-100 border border-gray-200 shadow-sm"
                        loading="lazy"
                        decoding="async"
                      />
                      <img
                        src={babuNewCoachingImage}
                        alt="Babu coaching"
                        className="w-full h-auto max-h-[28rem] rounded-xl object-contain bg-gray-100 border border-gray-200 shadow-sm"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setIsBabuBioOpen(false)}
                      className="px-5 py-2.5 rounded-lg bg-primary-blue text-white font-quicksand font-semibold hover:bg-primary-green transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isAnandBioOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <button
                type="button"
                aria-label="Close Anand M bio"
                onClick={() => setIsAnandBioOpen(false)}
                className="absolute inset-0 bg-black/50"
              />

              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="anand-bio-title"
                className="relative w-full max-w-4xl max-h-[88svh] overflow-y-auto rounded-xl bg-white shadow-2xl border border-primary-blue/20"
              >
                <div className="sticky top-0 bg-primary-blue text-white px-5 py-4 flex items-center justify-between">
                  <h4 id="anand-bio-title" className="text-2xl font-quicksand font-bold">Bio for Anand M</h4>
                  <button
                    type="button"
                    onClick={() => setIsAnandBioOpen(false)}
                    className="text-3xl leading-none opacity-90 hover:opacity-100"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>

                <div className="p-6 md:p-8 space-y-5 text-gray-800">
                  <div>
                    <h5 className="text-3xl font-quicksand font-bold text-primary-blue">Anand M</h5>
                    <p className="mt-1 text-lg font-semibold text-primary-green">
                      Golf Coach | Mysuru, Karnataka
                    </p>
                  </div>

                  <p className="text-lg leading-relaxed">
                    Anand M is a B-Certified NGAI Golf Instructor with five years of experience as a professional golfer and 15 years of golf coaching experience. He has been associated with Jayachamaraja Wadiyar Golf Club (JWGC), Mysuru, as a golf coach for the past 15 years.
                  </p>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-2">Professional Highlights</p>
                    <ul className="list-disc pl-6 space-y-1 text-lg leading-relaxed">
                      <li>NGAI B-Certified Golf Instructor</li>
                      <li>5 years of experience as a professional golfer</li>
                      <li>15 years of golf coaching experience</li>
                      <li>Golf Coach at Jayachamaraja Wadiyar Golf Club, Mysuru</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-2xl font-quicksand font-bold text-primary-green mb-2">
                      Adaptive Golf (G4D) – Coaching Programmes
                    </p>
                    <ul className="list-disc pl-6 space-y-1 text-lg leading-relaxed">
                      <li>EDGA Sampler Coach Programme</li>
                      <li>Inclusive Golf Coach Education Programme by The Golf Trust, UK</li>
                    </ul>
                  </div>

                  <p className="text-lg leading-relaxed">
                    His exposure to adaptive golf has strengthened his enthusiasm for inclusive coaching, and he looks forward to making golf accessible and enjoyable for everyone, regardless of ability.
                  </p>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setIsAnandBioOpen(false)}
                      className="px-5 py-2.5 rounded-lg bg-primary-blue text-white font-quicksand font-semibold hover:bg-primary-green transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.section>
    </motion.div>
  );
};

export default TeamContent;
