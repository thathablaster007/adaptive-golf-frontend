import React from 'react';

const CalendarEventEntry = ({ event, season, onSelectImage }) => (
  <>
    <div className="border-b border-gray-200 bg-white lg:hidden">
      <div className="px-5 py-6 space-y-7 text-center flex flex-col items-center">
        <div className="space-y-3 w-full">
          <div className="text-lg font-semibold text-gray-900">{event.number}</div>
          <div className="mx-auto inline-flex flex-col gap-1.5 rounded-none bg-[#f7f7fb] px-4 py-3 text-blue-700 text-sm font-medium shadow-sm">
            <span>{event.date}</span>
            <span className="text-sm">{season}</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 pt-1 w-full">
          <img
            src={event.mainLogo}
            alt="Adaptive Golf Alliance logo"
            className="h-24 w-32 object-contain"
            loading="eager"
            decoding="async"
          />
          <img
            src={event.partnerLogo}
            alt={event.partnerLogoAlt}
            className="h-18 w-24 object-contain"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="w-full max-w-[24rem] bg-[#f3f3f3] px-4 py-4 space-y-2 shadow-sm text-center">
          <h2 className="text-2xl font-semibold text-primary-blue leading-tight">
            {event.title}
          </h2>
          <p className="text-base text-gray-700">
            <span className="font-semibold text-gray-800">Venue:</span> {event.venue}
          </p>
          <p className="text-base text-gray-700">
            <span className="font-semibold text-gray-800">Practice Rd:</span> {event.practiceRound}
          </p>
        </div>

        {event.previewImage && (
          <button
            type="button"
            onClick={() =>
              onSelectImage({ src: event.previewImage, alt: event.previewImageAlt })
            }
            className="block w-full max-w-[28rem] overflow-hidden border border-gray-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            <img
              src={event.previewImage}
              alt={event.previewImageAlt}
              className="h-auto w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </button>
        )}

        <div className="flex flex-col items-center gap-3 pt-1">
          {event.winners.map((winner) => (
            <div key={winner.name} className="flex flex-col items-center gap-3">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#e9eef4] shadow-sm shrink-0">
                <img
                  src={winner.photo}
                  alt={winner.name}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="min-w-0 text-center">
                <div className="text-lg font-semibold text-primary-blue leading-snug">
                  {winner.name}
                </div>
                {winner.category && (
                  <div className="mt-1 text-base text-gray-800">{winner.category}</div>
                )}
              </div>
            </div>
          ))}
          <div className="mt-1 text-base text-gray-800">{event.status}</div>
        </div>
      </div>
    </div>

    <div className="hidden border-b border-gray-200 bg-white lg:block">
      <div className="grid grid-cols-1 lg:grid-cols-[72px_230px_minmax(420px,1fr)_230px_150px] gap-5 px-6 py-7 lg:items-center">
        <div className="text-lg md:text-xl text-gray-900 lg:text-center lg:justify-self-center">
          {event.number}
        </div>

        <div className="lg:justify-self-start lg:self-center">
          <div className="inline-flex flex-col gap-1.5 rounded-none bg-[#f7f7fb] px-4 py-3 text-blue-700 text-sm md:text-base font-medium shadow-sm">
            <span>{event.date}</span>
            <span className="text-sm md:text-base">{season}</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-14">
          <div className="shrink-0 flex flex-col items-center justify-center gap-3 lg:pt-1 lg:self-center">
            <img
              src={event.mainLogo}
              alt="Adaptive Golf Alliance logo"
              className={
                event.mainLogoDesktopClassName ||
                'h-28 w-36 md:h-32 md:w-40 object-contain'
              }
              loading="eager"
              decoding="async"
            />
            <img
              src={event.partnerLogo}
              alt={event.partnerLogoAlt}
              className={
                event.partnerLogoDesktopClassName ||
                'h-20 w-28 md:h-24 md:w-32 object-contain'
              }
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="min-w-0 flex-1 pt-1 lg:pt-0 lg:pl-2 lg:self-center">
            <div className="max-w-[34rem] space-y-2">
              <h2 className="text-xl md:text-2xl font-semibold text-primary-blue leading-tight">
                {event.title}
              </h2>
              <p className="text-base md:text-lg text-gray-700">
                <span className="font-semibold text-gray-800">Venue:</span> {event.venue}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-base md:text-lg text-gray-700">
                <span className="font-semibold text-gray-800">Practice Rd:</span>
                <span>{event.practiceRound}</span>
              </div>

              {event.previewImage && (
                <div className="mt-2 flex w-full">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectImage({ src: event.previewImage, alt: event.previewImageAlt })
                    }
                    className="group mx-auto lg:-translate-x-20 inline-flex w-fit overflow-hidden border border-gray-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <img
                      src={event.previewImage}
                      alt={event.previewImageAlt}
                      className="h-24 w-36 md:h-28 md:w-44 object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 text-center">
          {event.winners.map((winner) => (
            <div
              key={winner.name}
              className={
                event.winners.length > 1
                  ? 'flex w-full items-center gap-2 text-left'
                  : 'flex flex-col items-center gap-2'
              }
            >
              <div
                className={`flex ${
                  event.winners.length > 1
                    ? 'h-16 w-16'
                    : 'h-24 w-24 md:h-28 md:w-28'
                } shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#e9eef4] shadow-sm`}
              >
                <img
                  src={winner.photo}
                  alt={winner.name}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className={`font-semibold text-primary-blue leading-snug ${
                  event.winners.length > 1
                    ? 'text-sm md:text-base'
                    : 'text-lg md:text-xl'
                }`}
              >
                <div>{winner.name}</div>
                {winner.category && (
                  <div className="mt-1 text-sm md:text-base font-normal text-gray-800">
                    {winner.category}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-base md:text-lg text-gray-800 lg:text-center lg:self-center lg:justify-self-center">
          {event.status}
        </div>
      </div>
    </div>
  </>
);

export default CalendarEventEntry;
