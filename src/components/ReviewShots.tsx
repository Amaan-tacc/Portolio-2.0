import { REVIEW_SHOTS } from '../data/reviewShots';

export function ReviewShots() {
  return (
    <ul className="review-shots" aria-label="Screenshots of client reviews" tabIndex={0}>
      {REVIEW_SHOTS.map(shot => <li key={shot.src}><img src={shot.src} width={538} height={shot.height} alt={shot.alt} loading="lazy" decoding="async" /></li>)}
    </ul>
  );
}
