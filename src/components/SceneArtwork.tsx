import { useState } from 'react';
import { SceneMood } from '../engine/types';

export const PHOTO_PATHS = {
  dawn: '/src/assets/images/photo_title_maidan_dawn_1796621588841.jpg',
  kitchen: '/src/assets/images/photo_kerala_home_study_1796621588923.jpg',
  monsoon: '/src/assets/images/photo_monsoon_nets_1796621589269.jpg',
  quiet: '/src/assets/images/photo_train_station_dusk_1796621590461.jpg',
  match: '/src/assets/images/photo_ranji_dressing_room_1796621589703.jpg',
  stadium: '/src/assets/images/photo_floodlit_stadium_1796621589818.jpg',
} as const;

interface SceneArtworkProps {
  mood: SceneMood;
  nodeId: string;
  location: string;
  seasonLabel: string;
}

function getPhotoForScene(mood: SceneMood, nodeId: string): { src: string; alt: string } {
  if (mood === 'stadium') {
    return {
      src: PHOTO_PATHS.stadium,
      alt: 'Players walking out from a stadium tunnel toward a floodlit Indian international cricket ground.',
    };
  }
  if (mood === 'match') {
    return {
      src: PHOTO_PATHS.match,
      alt: 'Inside an Indian First-Class cricket dressing room looking out toward a sunlit green pitch.',
    };
  }
  if (mood === 'kitchen') {
    return {
      src: PHOTO_PATHS.kitchen,
      alt: 'A quiet Indian home wooden table at night with black tea, mathematics notebooks, a red leather cricket ball, and worn gloves.',
    };
  }
  if (mood === 'quiet') {
    return {
      src: PHOTO_PATHS.quiet,
      alt: 'An Indian railway station platform at dusk with warm lights and a wooden bench.',
    };
  }
  if (mood === 'monsoon') {
    return {
      src: PHOTO_PATHS.monsoon,
      alt: 'Damp outdoor cricket practice nets in Kerala surrounded by coconut palms under monsoon clouds.',
    };
  }
  if (nodeId === 'age_16_district_trial_intro') {
    return {
      src: PHOTO_PATHS.dawn,
      alt: 'Early morning red-earth cricket ground with coconut matting pitch and wooden stumps.',
    };
  }
  return {
    src: PHOTO_PATHS.dawn,
    alt: 'Early morning local Indian cricket ground with red soil, coconut matting pitch, and wooden stumps.',
  };
}

export function SceneArtwork({
  mood,
  nodeId,
  location,
  seasonLabel,
}: SceneArtworkProps) {
  const [imgError, setImgError] = useState(false);
  const asset = getPhotoForScene(mood, nodeId);

  return (
    <figure className="overflow-hidden rounded-xl border border-[#233041] bg-[#121B26]">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0E1722]">
        {!imgError ? (
          <>
            <img
              src={asset.src}
              alt={asset.alt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(11,18,27,0.08) 0%, rgba(11,18,27,0.42) 100%)',
              }}
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F1B29] via-[#162637] to-[#1A2E25] p-6 text-center text-[#E8ECF2]">
            <p className="font-display text-lg font-medium">{location}</p>
          </div>
        )}
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#233041] bg-[#121B26] px-4 py-2.5 text-xs text-[#A9B4C2]">
        <span className="font-medium text-[#E8ECF2]">{location}</span>
        <span>{seasonLabel}</span>
      </figcaption>
    </figure>
  );
}
