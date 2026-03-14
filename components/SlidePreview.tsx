import React, { useEffect, useRef, useState } from 'react';
import { SlideContent, DesignConfig } from '../types';
import { Star, CheckCircle, Circle, Zap, TrendingUp, Award, Target } from 'lucide-react';

interface SlidePreviewProps {
  content: SlideContent;
  design: DesignConfig;
  isActive: boolean;
}

const POSTER_W = 540;
const POSTER_H = 720;

// Icon mapping for benefits
const benefitIcons = [Star, Zap, TrendingUp, Award, Target, CheckCircle];

const SlidePreview: React.FC<SlidePreviewProps> = ({ content, design, isActive }) => {
  const slideId = `slide-container-${content.id}`;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const compute = () => {
      const parent = wrapper.parentElement;
      if (!parent) return;
      const availW = parent.clientWidth - 100;
      const availH = parent.clientHeight - 16;
      const scaleByW = availW / POSTER_W;
      const scaleByH = availH / POSTER_H;
      setScale(Math.min(1, scaleByW, scaleByH));
    };

    compute();
    const ro = new ResizeObserver(compute);
    if (wrapper.parentElement) ro.observe(wrapper.parentElement);
    return () => ro.disconnect();
  }, []);

  // Get icon for benefit index
  const getBenefitIcon = (index: number) => {
    const IconComponent = benefitIcons[index % benefitIcons.length];
    return <IconComponent size={14} fill="currentColor" stroke="none" />;
  };

  return (
    <div
      ref={wrapperRef}
      style={{
        width: POSTER_W * scale,
        height: POSTER_H * scale,
        flexShrink: 0,
        position: 'relative',
      }}
    >
      <div
        id={slideId}
        className={`poster-root slide-shadow ${isActive ? 'active' : 'inactive'}`}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: POSTER_W,
          height: POSTER_H,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          border: `1px solid ${design.primaryColor}20`,
          background: `linear-gradient(135deg, ${design.accentColor} 0%, #ffffff 100%)`,
          color: design.textColor,
          flexShrink: 0,
        }}
      >
        {/* Dynamic Custom CSS Injection */}
        <style>
          {`#${slideId} { ${design.customCss} }`}
        </style>

        {/* Subtle Gradient Background Overlay */}
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at top right, ${design.primaryColor}08 0%, transparent 50%),
                         radial-gradient(circle at bottom left, ${design.secondaryColor}05 0%, transparent 50%)`,
            pointerEvents: 'none',
          }}
        />

        {/* Pattern Overlay */}
        <div 
          className="pattern-overlay" 
          style={{ 
            backgroundImage: `radial-gradient(${design.primaryColor} 0.5px, transparent 0.5px)`, 
            backgroundSize: '28px 28px',
            opacity: 0.03,
          }}
        />

        {/* Corner Badge - Modern Gradient */}
        <div className="poster-badge-container">
          <div 
            className="poster-badge" 
            style={{ 
              background: `linear-gradient(135deg, ${design.secondaryColor} 0%, ${design.primaryColor} 100%)`,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            }}
          >
            {content.badgeText}
          </div>
        </div>

        {/* Logo */}
        {design.logoUrl && (
          <div className="logo-container">
            <img 
              src={design.logoUrl} 
              alt="Logo" 
              className="poster-logo" 
              crossOrigin="anonymous" 
            />
          </div>
        )}

        {/* Header - Enhanced Typography */}
        <header className="poster-header">
          <div className="poster-titles">
            <h1 
              className="poster-header-title" 
              style={{ 
                color: design.primaryColor,
                letterSpacing: '0.2em',
              }}
            >
              {content.headerTitle}
            </h1>
            <h2 
              className="poster-headline" 
              style={{ 
                background: `linear-gradient(135deg, ${design.primaryColor} 0%, ${design.secondaryColor} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {content.mainTitle}
            </h2>
            <p className="poster-subtitle" style={{ color: design.textColor }}>
              {content.subTitle}
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="poster-main">
          {/* Benefits Card - Glassmorphism Design */}
          <div 
            className="poster-benefits" 
            style={{ 
              borderColor: `${design.primaryColor}30`,
              background: `linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, ${design.accentColor}80 100%)`,
            }}
          >
            <div 
              className="poster-benefits-header" 
              style={{ 
                background: `linear-gradient(135deg, ${design.primaryColor} 0%, ${design.secondaryColor} 100%)`,
                boxShadow: `0 8px 24px ${design.primaryColor}40`,
              }}
            >
              {content.benefitsHeader}
            </div>
            <div className="poster-benefits-list">
              {content.benefits.slice(0, 4).map((benefit, idx) => (
                <div key={idx} className="poster-benefit-item">
                  <div 
                    className="benefit-icon-container" 
                    style={{ 
                      background: `linear-gradient(135deg, ${design.primaryColor}20 0%, ${design.secondaryColor}20 100%)`,
                      color: design.primaryColor,
                    }}
                  >
                    {getBenefitIcon(idx)}
                  </div>
                  <p 
                    className="poster-benefit-text" 
                    style={{ 
                      color: design.textColor,
                    }}
                  >
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements Card - Minimalist Design */}
          <div 
            className="poster-requirements" 
            style={{ 
              backgroundColor: `${design.primaryColor}08`,
              borderColor: `${design.primaryColor}15`,
            }}
          >
            <h3 
              className="poster-requirements-header" 
              style={{ 
                color: design.primaryColor, 
                borderColor: `${design.primaryColor}25`,
              }}
            >
              {content.requirementsHeader}
            </h3>
            <ul className="poster-requirements-list">
              {content.requirements.slice(0, 6).map((req, idx) => (
                <li 
                  key={idx} 
                  className="poster-requirement-item" 
                  style={{ 
                    color: design.textColor,
                  }}
                >
                  <span 
                    className="poster-dot" 
                    style={{ 
                      backgroundColor: design.secondaryColor,
                      boxShadow: `0 2px 6px ${design.secondaryColor}40`,
                    }}
                  />
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </main>

        {/* Footer - Modern Bar */}
        <footer
          className="poster-footer"
          style={{
            background: `linear-gradient(180deg, ${design.primaryColor}08 0%, ${design.primaryColor}15 100%)`,
            borderTop: `2px solid ${design.primaryColor}25`,
          }}
        >
          <span
            className="poster-footer-left"
            style={{
              color: design.primaryColor,
              opacity: 0.9,
            }}
          >
            @altajer_digital
          </span>
          <span
            className="poster-footer-right"
            style={{
              color: design.primaryColor,
              opacity: 0.9,
            }}
          >
            منصة التاجر الرقمية
          </span>
        </footer>
      </div>
    </div>
  );
};

export default SlidePreview;
