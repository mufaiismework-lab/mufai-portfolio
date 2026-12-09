import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE_META } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';

const PORTRAIT_ASSETS = [
  {
    localUrl: '/assets/portraits/mufai-profile-8514.webp',
    srcSet: '/assets/portraits/mufai-profile-8514-480w.webp 480w, /assets/portraits/mufai-profile-8514.webp 729w',
    sourceUrl: '/assets/aistudio/IMG_8514_d772511a.JPG',
    alt: 'Studio portrait of Muhammad Fadilah Ikhwan (MUFAI) in dark blazer and white shirt against pink background',
    altId: 'Potret studio Muhammad Fadilah Ikhwan (MUFAI) mengenakan jas gelap dan kemeja putih dengan latar merah muda',
  },
  {
    localUrl: '/assets/portraits/mufai-portrait-1.webp',
    srcSet: '/assets/portraits/mufai-portrait-1-480w.webp 480w, /assets/portraits/mufai-portrait-1.webp 800w',
    sourceUrl: `https://drive.google.com/file/d/${PROFILE_META.portraitDriveIds[0]}/view?usp=sharing`,
    alt: 'Portrait of Muhammad Fadilah Ikhwan (MUFAI) operating a Sony cinema camera on location',
    altId: 'Potret Muhammad Fadilah Ikhwan (MUFAI) mengoperasikan kamera sinema Sony di lokasi',
  },
  {
    localUrl: '/assets/portraits/mufai-portrait-2.webp',
    srcSet: '/assets/portraits/mufai-portrait-2-480w.webp 480w, /assets/portraits/mufai-portrait-2.webp 960w',
    sourceUrl: `https://drive.google.com/file/d/${PROFILE_META.portraitDriveIds[1]}/view?usp=sharing`,
    alt: 'Editorial studio portrait of Muhammad Fadilah Ikhwan (MUFAI) in denim jacket',
    altId: 'Potret studio editorial Muhammad Fadilah Ikhwan (MUFAI) mengenakan jaket denim',
  },
  {
    localUrl: '/assets/portraits/mufai-portrait-4.webp',
    srcSet: '/assets/portraits/mufai-portrait-4-480w.webp 480w, /assets/portraits/mufai-portrait-4.webp 800w',
    sourceUrl: `https://drive.google.com/file/d/${PROFILE_META.portraitDriveIds[3]}/view?usp=sharing`,
    alt: 'Field documentary portrait of Muhammad Fadilah Ikhwan (MUFAI) filming with cinema rig in forest',
    altId: 'Potret dokumenter lapangan Muhammad Fadilah Ikhwan (MUFAI) merekam dengan perangkat kamera di hutan',
  },
];

interface EditorialPortraitProps {
  preferredIndex?: number;
}

export function EditorialPortrait({ preferredIndex = 0 }: EditorialPortraitProps) {
  const { language, copy, idBundle } = useLanguage();
  const orderedIndices = [
    preferredIndex,
    ...PORTRAIT_ASSETS.map((_, idx) => idx).filter((idx) => idx !== preferredIndex),
  ];

  const [step, setStep] = useState(0);
  const [allFailed, setAllFailed] = useState(false);

  useEffect(() => {
    setStep(0);
    setAllFailed(false);
  }, [preferredIndex]);

  const activeIndex = orderedIndices[step] ?? 0;
  const activeAsset = PORTRAIT_ASSETS[activeIndex] ?? PORTRAIT_ASSETS[0];
  const descriptor =
    language === 'id' && idBundle
      ? idBundle.profileId.PROFILE_META_ID.descriptor
      : PROFILE_META.descriptor;

  const handleImageError = () => {
    if (step < orderedIndices.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      setAllFailed(true);
    }
  };

  return (
    <div className="space-y-3">
      <div className="relative aspect-square w-full bg-[#202020] overflow-hidden border border-[#202020]/15">
        {!allFailed && activeAsset ? (
          <img
            src={activeAsset.localUrl}
            srcSet={activeAsset.srcSet}
            sizes="(max-width: 1023px) 100vw, 440px"
            alt={language === 'id' ? activeAsset.altId : activeAsset.alt}
            width={729}
            height={729}
            loading="lazy"
            decoding="async"
            onError={handleImageError}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full p-8 flex flex-col justify-between bg-[#202020] text-[#F2EFE8]">
            <div className="flex items-center justify-between text-xs text-[#F2EFE8]/60">
              <span>Muhammad Fadilah Ikhwan</span>
              <span>Jakarta, Indonesia</span>
            </div>

            <div className="my-auto space-y-3">
              <div className="font-display text-5xl md:text-6xl font-bold tracking-tight text-[#FFFFFF]">
                MUFAI
              </div>
              <p className="text-sm text-[#F2EFE8]/75 leading-relaxed">
                {descriptor}
              </p>
            </div>

            <div className="pt-4 border-t border-[#F2EFE8]/15 text-xs text-[#F2EFE8]/65">
              {copy.portrait.fallbackSub}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E5E5E]">
        <span>Muhammad Fadilah Ikhwan · {PROFILE_META.location}</span>
        <a
          href={activeAsset.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#202020] hover:text-[#4656C8] transition-colors"
        >
          <span>{copy.portrait.sourcePortraitFile}</span>
          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
