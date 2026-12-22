import React, { useRef, useState } from 'react';
import {
  MapPin,
  GraduationCap,
  Trophy,
  Award,
  BarChart3,
  RefreshCw,
} from 'lucide-react';
import './RankCard.css';
import { safeImageUrl } from '../utils/safeImageUrl';

const formatRank = (value) => {
  if (value === null || value === undefined || value === '' || value === '—') {
    return '—';
  }
  const str = String(value).trim();
  return str.startsWith('#') ? str : `#${str}`;
};

const formatZScore = (value) => {
  if (value === null || value === undefined || value === '') return '—';
  const num = Number(value);
  return Number.isFinite(num) ? num.toFixed(4) : '—';
};

const getInitials = (name) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  return parts
    .slice(-2)
    .map((w) => w[0] || '')
    .join('')
    .toUpperCase();
};

const RankCard = ({
  name = 'Student',
  district = '—',
  stream = 'A/L Student',
  islandRank,
  districtRank,
  zScore,
  photo: rawPhoto = '',
  subtitle = 'Learn-Steer · Student Rank',
  referrerPolicy,
  loading = 'lazy',
  interactive = true,
  className = '',
}) => {
  const [flipped, setFlipped] = useState(false);
  const [moving, setMoving] = useState(false);
  const [failedPhoto, setFailedPhoto] = useState(null);
  const tiltRef = useRef(null);
  const flipRef = useRef(null);

  // Only http(s) or a base64 image data URL reaches <img src>; anything else
  // falls back to the initials.
  const photo = safeImageUrl(rawPhoto);
  const showPhoto = Boolean(photo) && failedPhoto !== photo;

  const safeName = String(name || 'Student').trim() || 'Student';
  const safeDistrict = district || '—';
  const safeStream = stream && stream !== 'N/A' ? stream : 'A/L Student';
  const formattedZ = formatZScore(zScore);
  const formattedIsland = formatRank(islandRank);
  const formattedDistrict = formatRank(districtRank);
  const initials = getInitials(safeName);

  const resetTilt = () => {
    setMoving(false);
    if (flipRef.current) {
      flipRef.current.style.removeProperty('--rx');
      flipRef.current.style.removeProperty('--ry');
    }
  };

  const toggleFlip = () => {
    if (!interactive) return;
    resetTilt();
    setFlipped((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (!interactive) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFlip();
    }
  };

  const handlePointerMove = (e) => {
    if (
      !interactive ||
      e.pointerType !== 'mouse' ||
      flipped ||
      !tiltRef.current ||
      !flipRef.current ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = tiltRef.current.getBoundingClientRect();
    setMoving(true);
    flipRef.current.style.setProperty(
      '--rx',
      `${(0.5 - (e.clientY - rect.top) / rect.height) * 12}deg`,
    );
    flipRef.current.style.setProperty(
      '--ry',
      `${((e.clientX - rect.left) / rect.width - 0.5) * 12}deg`,
    );
  };

  return (
    <div className={`rk ${className}`}>
      <div
        ref={tiltRef}
        className={`rk-tilt${moving ? ' moving' : ''}${flipped ? ' flipped' : ''}`}
        tabIndex={interactive ? 0 : -1}
        role="button"
        aria-pressed={flipped}
        aria-label={`${safeName} rank card. Press to flip.`}
        onClick={toggleFlip}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
      >
        <div ref={flipRef} className="rk-flip">
          {/* Front Face */}
          <div className="rk-face rk-front" aria-hidden={flipped}>
            <span className="rk-tag rk-stream" title={safeStream}>
              <GraduationCap className="rk-ico" aria-hidden="true" />
              <span>{safeStream}</span>
            </span>

            <span className="rk-tag rk-z">
              <BarChart3 className="rk-ico" aria-hidden="true" />
              <span>Z-score {formattedZ}</span>
            </span>

            <span className="rk-turn" aria-hidden="true">
              <RefreshCw className="rk-ico" />
            </span>

            <div className="rk-photo">
              {initials}
              {showPhoto && (
                <img
                  src={photo}
                  alt={safeName}
                  loading={loading}
                  referrerPolicy={referrerPolicy}
                  onError={() => setFailedPhoto(photo)}
                />
              )}
            </div>

            <h3 className={`rk-name${safeName.length > 22 ? ' rk-long' : ''}`}>
              {safeName}
            </h3>

            <p className="rk-place">
              <MapPin className="rk-ico" aria-hidden="true" />
              <span>{safeDistrict}</span>
            </p>

            <dl className="rk-ranks">
              <div className="rk-island">
                <dt>
                  <Trophy className="rk-ico" aria-hidden="true" />
                  Island rank
                </dt>
                <dd>{formattedIsland}</dd>
              </div>
              <div className="rk-district">
                <dt>
                  <Award className="rk-ico" aria-hidden="true" />
                  District rank
                </dt>
                <dd>{formattedDistrict}</dd>
              </div>
            </dl>
          </div>

          {/* Back Face */}
          <div className="rk-face rk-back" aria-hidden={!flipped}>
            <h4>{safeName}</h4>
            <p className="rk-back-sub">{subtitle}</p>
            <dl>
              <div>
                <dt>
                  <MapPin className="rk-ico" aria-hidden="true" />
                  District
                </dt>
                <dd>{safeDistrict}</dd>
              </div>
              <div>
                <dt>
                  <GraduationCap className="rk-ico" aria-hidden="true" />
                  Stream
                </dt>
                <dd>{safeStream}</dd>
              </div>
              <div>
                <dt>
                  <Trophy className="rk-ico" aria-hidden="true" />
                  Island rank
                </dt>
                <dd className="is-gold">{formattedIsland}</dd>
              </div>
              <div>
                <dt>
                  <Award className="rk-ico" aria-hidden="true" />
                  District rank
                </dt>
                <dd>{formattedDistrict}</dd>
              </div>
              <div>
                <dt>
                  <BarChart3 className="rk-ico" aria-hidden="true" />
                  Z-score
                </dt>
                <dd>{formattedZ}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RankCard;
