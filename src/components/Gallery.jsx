import { useRef, useState } from 'react';

// Position of image i relative to the current one, wrapping around: 0 is in front,
// -1 and 1 peek out on either side, anything further away is hidden.
function offsetOf(i, index, count) {
  const d = (i - index + count) % count;
  return d > count / 2 ? d - count : d;
}

// A small stack of a project's images that opens a full-screen carousel.
export function Gallery({ images, title }) {
  const dialog = useRef(null);
  const dragX = useRef(null);
  const dragged = useRef(false);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  if (!images?.length) return null;

  const count = images.length;
  const step = (d) => setIndex((i) => (i + d + count) % count);
  const show = () => {
    setIndex(0);
    setOpen(true);
    dialog.current.showModal();
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  // Swipe or drag sideways to change image.
  const onPointerUp = (e) => {
    const dx = dragX.current === null ? 0 : e.clientX - dragX.current;
    dragX.current = null;
    dragged.current = Math.abs(dx) > 40;
    if (dragged.current) step(dx < 0 ? 1 : -1);
  };
  // A drag ends with a click on the image it started on, which must not select that image again.
  const onClickCapture = (e) => {
    if (dragged.current) e.stopPropagation();
    dragged.current = false;
  };

  return (
    <div className="gallery">
      <button type="button" className={`stack stack--${Math.min(count, 3)}`} onClick={show} aria-label={`View ${title} images (${count})`}>
        {images.slice(0, 3).map((src) => (
          <img key={src} src={src} alt="" loading="lazy" />
        ))}
      </button>
      <dialog
        ref={dialog}
        className="carousel"
        aria-label={`${title} images`}
        onClose={() => setOpen(false)}
        onKeyDown={onKeyDown}
        // Keeps the card behind the carousel from tilting.
        onPointerMove={(e) => e.stopPropagation()}
      >
        <button type="button" className="carousel-close" onClick={() => dialog.current.close()} aria-label="Close">
          ✕
        </button>
        <div
          className="carousel-stage"
          onClickCapture={onClickCapture}
          onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
          onPointerDown={(e) => (dragX.current = e.clientX)}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (dragX.current = null)}
        >
          {open &&
            images.map((src, i) => {
              const offset = offsetOf(i, index, count);
              return (
                <img
                  key={src}
                  src={src}
                  alt={`${title} ${i + 1} of ${count}`}
                  draggable={false}
                  className={Math.abs(offset) > 1 ? 'is-hidden' : offset ? 'is-side' : 'is-front'}
                  style={{ '--offset': offset }}
                  aria-hidden={offset !== 0}
                  onClick={() => offset && setIndex(i)}
                />
              );
            })}
        </div>
        {count > 1 && (
          <div className="carousel-dots">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                className={i === index ? 'is-active' : ''}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        )}
      </dialog>
    </div>
  );
}
