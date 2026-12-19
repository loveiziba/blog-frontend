import { HERO_IMAGES, fallbackOnError } from '../images';

// Bandeau de trois photos avec la phrase d'accroche.
export default function Hero({ title = 'Ma vie. Mon blog.' }) {
  return (
    <section className="hero">
      <div className="hero-images">
        {HERO_IMAGES.map((image) => (
          <img
            key={image.url}
            src={image.url}
            alt=""
            style={{ objectPosition: image.position }}
            onError={fallbackOnError(image)}
          />
        ))}
      </div>
      <h1 className="hero-title">{title}</h1>
    </section>
  );
}
