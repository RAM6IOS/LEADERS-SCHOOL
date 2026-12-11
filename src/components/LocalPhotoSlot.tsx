import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useMedia } from '../context/MediaContext';

interface LocalPhotoSlotProps {
  slotId: string;
  title: string;
  subtitle?: string;
  icon?: string;
  aspectClass?: string;
  roundedClass?: string;
  bgClass?: string;
  compact?: boolean;
  iconCircle?: boolean;
  allowUpload?: boolean;
  onImageClick?: () => void;
}

export function LocalPhotoSlot({
  slotId,
  title,
  subtitle,
  icon = 'photo_camera',
  aspectClass = 'aspect-[4/3]',
  roundedClass = 'rounded-lg',
  bgClass = 'bg-light-gray',
  compact = false,
  iconCircle = false,
  allowUpload = true,
  onImageClick,
}: LocalPhotoSlotProps) {
  const { t } = useApp();
  const { images, uploadSlotImage, removeSlotImage } = useMedia();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const savedSrc = images[slotId];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await uploadSlotImage(slotId, file);
    }
    e.target.value = '';
  };

  const triggerUpload = (e: React.MouseEvent) => {
    e.stopPropagation();
    inputRef.current?.click();
  };

  const handleRemove = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await removeSlotImage(slotId);
  };

  return (
    <div
      className={`group/photo relative w-full ${aspectClass} ${roundedClass} overflow-hidden ${
        savedSrc
          ? 'border border-outline-variant bg-surface-variant'
          : `${bgClass} border border-dashed border-surface-container`
      }`}
    >
      {allowUpload && (
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          aria-label={t({ ar: 'اختيار صورة محلية', fr: 'Choisir une photo locale' })}
        />
      )}

      {savedSrc ? (
        <>
          <img
            src={savedSrc}
            alt={title}
            onClick={onImageClick}
            className={`w-full h-full object-cover ${onImageClick ? 'cursor-pointer' : ''}`}
          />

          {allowUpload && (
            <div className="absolute inset-x-0 bottom-0 p-gutter-sm bg-gradient-to-t from-dark-charcoal/75 via-dark-charcoal/35 to-transparent opacity-100 sm:opacity-0 sm:group-hover/photo:opacity-100 sm:focus-within:opacity-100 transition-opacity flex items-center justify-end gap-gutter-xs">
              <button
                type="button"
                onClick={triggerUpload}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-surface/95 text-primary hover:bg-surface font-label text-label-sm shadow-sm transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  upload
                </span>
                <span>{t({ ar: 'تغيير', fr: 'Changer' })}</span>
              </button>
              <button
                type="button"
                onClick={handleRemove}
                aria-label={t({ ar: 'حذف الصورة المحلية', fr: 'Supprimer la photo locale' })}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-surface/95 text-secondary hover:bg-brand-red-tint font-label text-label-sm shadow-sm transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  delete
                </span>
                <span>{t({ ar: 'حذف', fr: 'Supprimer' })}</span>
              </button>
            </div>
          )}
        </>
      ) : (
        <div
          onClick={onImageClick}
          className={`w-full h-full flex flex-col items-center justify-center ${
            compact ? 'gap-gutter-xs p-gutter-sm' : 'gap-gutter-xs sm:gap-gutter-sm p-gutter-md lg:p-gutter-lg'
          } text-center ${onImageClick ? 'cursor-pointer' : ''}`}
        >
          {iconCircle ? (
            <div className="w-14 h-14 rounded-full bg-surface border border-outline-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                {icon}
              </span>
            </div>
          ) : (
            <span
              className={`material-symbols-outlined ${
                compact ? 'text-headline-sm' : 'text-headline-md'
              } text-outline`}
              aria-hidden="true"
            >
              {icon}
            </span>
          )}

          <span
            className={
              compact
                ? 'font-label text-label-sm text-outline'
                : 'font-title text-title-md text-dark-charcoal'
            }
          >
            {title}
          </span>

          {subtitle && (
            <span className="font-body text-body-sm text-outline max-w-xs">{subtitle}</span>
          )}

          {allowUpload && (
            <button
              type="button"
              onClick={triggerUpload}
              className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface border border-outline-variant text-primary hover:bg-royal-blue-tint hover:border-primary font-label text-label-sm transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                add_photo_alternate
              </span>
              <span>{t({ ar: 'إضافة وحفظ محلياً', fr: 'Ajouter en local' })}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
