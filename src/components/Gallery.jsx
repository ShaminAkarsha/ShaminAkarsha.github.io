import { useRef, useState } from 'react';

// Project cover image that opens a full-screen viewer with all of the project's images.
export function Gallery({ images, title }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  if (!images?.length) return null;

  const many = images.length > 1;
  const step = (d) => setIndex((i) => (i + d + images.length) % images.length);
  const open = () => {
    setIndex(0);
    dialog.current.showModal();
  };
  const onKeyDown = (e) => {
    if (!many) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <div className="gallery">
      <button type="button" className="gallery-cover" onClick={open} aria-label={`View ${title} screenshots`}>
        <img src={images[0]} alt={`${title} screenshot`} loading="lazy" />
        {many && <span className="gallery-count">{images.length} images</span>}
      </button>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`${title} screenshots`}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        // Keeps the card behind the viewer from tilting.
        onPointerMove={(e) => e.stopPropagation()}
      >
        <button type="button" className="lightbox-close" onClick={() => dialog.current.close()} aria-label="Close">
          ✕
        </button>
        <img src={images[index]} alt={`${title} screenshot ${index + 1}`} loading="lazy" />
        {many && (
          <div className="lightbox-bar">
            <button type="button" onClick={() => step(-1)} aria-label="Previous image">←</button>
            <span>
              {index + 1} / {images.length}
            </span>
            <button type="button" onClick={() => step(1)} aria-label="Next image">→</button>
          </div>
        )}
      </dialog>
    </div>
  );
}
