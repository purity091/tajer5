import React, { useRef, useState } from 'react';
import { SlideContent, DesignConfig, TabType, ThemePreset } from '../types';
import { THEMES, PREDEFINED_LOGOS } from '../constants';
import { 
  Edit3, 
  Palette, 
  Sparkles, 
  Plus, 
  Code, 
  RotateCcw, 
  Download, 
  Image as ImageIcon, 
  X, 
  Loader2,
  Check,
  Trash2,
  Copy,
  Layers
} from 'lucide-react';
import { generateCarouselContent } from '../services/geminiService';

interface SidebarProps {
  activeSlide: SlideContent;
  design: DesignConfig;
  onUpdateContent: (id: string, updates: Partial<SlideContent>) => void;
  onUpdateDesign: (updates: Partial<DesignConfig>) => void;
  slides: SlideContent[];
  onAddSlide: () => void;
  onRemoveSlide: (id: string) => void;
  onSelectSlide: (id: string) => void;
  onDownload: () => Promise<void>;
}

const CSS_SNIPPETS = [
  { 
    name: 'عنوان ملكي', 
    css: '.poster-headline {\n  font-weight: 900 !important;\n  letter-spacing: -1px;\n  text-shadow: 2px 2px 0px rgba(0,0,0,0.05);\n}' 
  },
  { 
    name: 'إطار ذهبي متدرج', 
    css: '.poster-root {\n  border: 8px solid transparent !important;\n  border-image: linear-gradient(to bottom, #C4953B, #E6F0EB) 1 !important;\n}' 
  },
  { 
    name: 'خطوط عريضة', 
    css: '.poster-benefit-text {\n  font-weight: 700 !important;\n  font-size: 20px !important;\n}' 
  },
  { 
    name: 'خلفية داكنة', 
    css: '.poster-root {\n  background: #006747 !important;\n}\n.poster-headline, .poster-benefit-text {\n  color: #ffffff !important;\n}' 
  },
  { 
    name: 'تأثير زجاجي', 
    css: '.poster-benefits {\n  background: rgba(255,255,255,0.7) !important;\n  backdrop-filter: blur(10px);\n}' 
  },
  {
    name: 'تدرج لوني نصي',
    css: '.poster-headline {\n  background: linear-gradient(135deg, #2563EB 0%, #A855F7 100%) !important;\n  -webkit-background-clip: text !important;\n  -webkit-text-fill-color: transparent !important;\n}'
  },
];

const Sidebar: React.FC<SidebarProps> = ({
  activeSlide,
  design,
  onUpdateContent,
  onUpdateDesign,
  slides,
  onAddSlide,
  onRemoveSlide,
  onSelectSlide,
  onDownload
}) => {
  const [activeTab, setActiveTab] = React.useState<TabType>('content');
  const [aiPrompt, setAiPrompt] = React.useState('');
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAiGenerate = async () => {
    if (!aiPrompt) return;
    setIsGenerating(true);
    try {
      const result = await generateCarouselContent(aiPrompt);
      if (result.length > 0) {
        onUpdateContent(activeSlide.id, result[0] as Partial<SlideContent>);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadClick = async () => {
    setIsDownloading(true);
    try {
      await onDownload();
    } finally {
      setIsDownloading(false);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateDesign({ logoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const applyTheme = (theme: ThemePreset) => {
    onUpdateDesign({
      primaryColor: theme.primary,
      secondaryColor: theme.secondary,
      accentColor: theme.accent,
      textColor: theme.text
    });
  };

  const addSnippet = (css: string) => {
    onUpdateDesign({ customCss: design.customCss + '\n' + css });
  };

  return (
    <div className="sidebar-editor">
      {/* Tabs - Modern Pill Design */}
      <div className="sidebar-tabs">
        <TabButton active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} icon={<Sparkles size={15} />} label="الذكاء" />
        <TabButton active={activeTab === 'content'} onClick={() => setActiveTab('content')} icon={<Edit3 size={15} />} label="النصوص" />
        <TabButton active={activeTab === 'design'} onClick={() => setActiveTab('design')} icon={<Palette size={15} />} label="التصميم" />
        <TabButton active={activeTab === 'customize'} onClick={() => setActiveTab('customize')} icon={<Code size={15} />} label="CSS" />
      </div>

      <div className="sidebar-scroll-content custom-scrollbar">
        {/* Customize Tab */}
        {activeTab === 'customize' && (
          <div className="sidebar-section" style={{ gap: '1.5rem' }}>
            <div className="sidebar-section">
              <h3 className="sidebar-label accent">
                مقتطفات الخطوط والتنسيق
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.625rem' }}>
                {CSS_SNIPPETS.map((snippet) => (
                  <button
                    key={snippet.name}
                    onClick={() => addSnippet(snippet.css)}
                    className="secondary-button"
                    style={{ 
                      justifyContent: 'space-between', 
                      padding: '0.75rem 1rem',
                      fontSize: '12px',
                    }}
                  >
                    <span style={{ color: 'var(--sidebar-text-muted)', fontWeight: 'bold' }}>+</span>
                    <span style={{ fontWeight: 600 }}>{snippet.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-label accent">محرر CSS المتقدم</h3>
              <textarea
                value={design.customCss}
                onChange={(e) => onUpdateDesign({ customCss: e.target.value })}
                placeholder="/* استهدف .poster-headline للتعديل */"
                dir="ltr"
                className="textarea-field custom-scrollbar"
              />
            </div>

            <button
              onClick={() => onUpdateDesign({ customCss: '' })}
              className="secondary-button"
              style={{ color: '#F87171' }}
            >
              <RotateCcw size={14} />
              إعادة تعيين كافة التنسيقات
            </button>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="sidebar-section" style={{ gap: '1.25rem' }}>
            {/* Slide Selector */}
            <div className="sidebar-section">
              <label className="sidebar-label">قائمة الشرائح</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => onSelectSlide(s.id)}
                    className={`nav-button`}
                    style={{
                      width: '2.75rem',
                      height: '2.75rem',
                      borderRadius: 'var(--radius-lg)',
                      border: `2px solid ${s.id === activeSlide.id ? 'var(--accent-blue)' : 'var(--sidebar-border)'}`,
                      backgroundColor: s.id === activeSlide.id ? 'rgba(37, 99, 235, 0.15)' : 'transparent',
                      color: s.id === activeSlide.id ? 'var(--accent-blue)' : 'var(--sidebar-text)',
                      fontWeight: '800',
                      fontSize: '14px',
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
                <button 
                  onClick={onAddSlide} 
                  className="nav-button" 
                  style={{ 
                    width: '2.75rem', 
                    height: '2.75rem', 
                    borderRadius: 'var(--radius-lg)', 
                    border: '2px dashed var(--sidebar-border)', 
                    color: 'var(--sidebar-text-muted)',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            {/* Main Title Input */}
            <InputField 
              label="العنوان الرئيسي (36px)" 
              value={activeSlide.mainTitle} 
              onChange={(v) => onUpdateContent(activeSlide.id, { mainTitle: v })} 
            />
            
            {/* Header Title Input */}
            <InputField 
              label="العنوان العلوي" 
              value={activeSlide.headerTitle} 
              onChange={(v) => onUpdateContent(activeSlide.id, { headerTitle: v })} 
            />
            
            {/* Badge Text Input */}
            <InputField 
              label="نص الشارة" 
              value={activeSlide.badgeText} 
              onChange={(v) => onUpdateContent(activeSlide.id, { badgeText: v })} 
            />

            {/* Benefits Section */}
            <div className="sidebar-section" style={{ 
              borderTop: '1px solid var(--sidebar-border)', 
              paddingTop: '1.25rem',
              gap: '1rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label className="sidebar-label">المزايا (18px)</label>
                <span style={{ fontSize: '10px', color: 'var(--sidebar-text-muted)' }}>{activeSlide.benefits.length} عناصر</span>
              </div>
              {activeSlide.benefits.map((b, i) => (
                <div key={i} className="input-field-container">
                  <input
                    value={b}
                    onChange={(e) => {
                      const newBenefits = [...activeSlide.benefits];
                      newBenefits[i] = e.target.value;
                      onUpdateContent(activeSlide.id, { benefits: newBenefits });
                    }}
                    className="input-field"
                    placeholder={`الميزة ${i + 1}`}
                  />
                </div>
              ))}
            </div>

            {/* Requirements Section */}
            <div className="sidebar-section" style={{ 
              borderTop: '1px solid var(--sidebar-border)', 
              paddingTop: '1.25rem',
              gap: '1rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label className="sidebar-label">المتطلبات</label>
                <span style={{ fontSize: '10px', color: 'var(--sidebar-text-muted)' }}>{activeSlide.requirements.length} عناصر</span>
              </div>
              {activeSlide.requirements.map((r, i) => (
                <div key={i} className="input-field-container">
                  <input
                    value={r}
                    onChange={(e) => {
                      const newRequirements = [...activeSlide.requirements];
                      newRequirements[i] = e.target.value;
                      onUpdateContent(activeSlide.id, { requirements: newRequirements });
                    }}
                    className="input-field"
                    placeholder={`المتطلب ${i + 1}`}
                  />
                </div>
              ))}
            </div>

            {/* Delete Slide Button */}
            {slides.length > 1 && (
              <button
                onClick={() => onRemoveSlide(activeSlide.id)}
                className="secondary-button"
                style={{ 
                  color: '#F87171',
                  borderColor: 'rgba(248, 113, 113, 0.3)',
                  marginTop: '0.5rem',
                }}
              >
                <Trash2 size={14} />
                حذف الشريحة الحالية
              </button>
            )}
          </div>
        )}

        {/* Design Tab */}
        {activeTab === 'design' && (
          <div className="sidebar-section" style={{ gap: '1.75rem' }}>
            {/* Ready Themes */}
            <div className="sidebar-section">
              <label className="sidebar-label">الثيمات الجاهزة</label>
              <div className="theme-grid">
                {THEMES.map((t) => {
                  const isActive = design.primaryColor === t.primary && design.secondaryColor === t.secondary;
                  return (
                    <button
                      key={t.name}
                      onClick={() => applyTheme(t)}
                      className={`theme-card ${isActive ? 'active' : ''}`}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div className="theme-preview-dots">
                          <div className="theme-dot" style={{ backgroundColor: t.primary }}></div>
                          <div className="theme-dot" style={{ backgroundColor: t.secondary }}></div>
                        </div>
                        {isActive && <Check size={12} style={{ color: 'var(--accent-blue)' }} />}
                      </div>
                      <div className="theme-name" style={{ fontSize: '10px', fontWeight: '700' }}>{t.name}</div>
                      <div className="theme-bar">
                        <div style={{ width: '40%', backgroundColor: t.primary }}></div>
                        <div style={{ width: '15%', backgroundColor: t.secondary }}></div>
                        <div style={{ width: '45%', backgroundColor: t.accent }}></div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Color Pickers */}
            <div className="sidebar-section" style={{ 
              borderTop: '1px solid var(--sidebar-border)', 
              paddingTop: '1.25rem',
              gap: '1rem',
            }}>
              <label className="sidebar-label">تخصيص الألوان</label>
              <div className="color-picker-grid">
                <ModernColorPicker label="الأساسي" value={design.primaryColor} onChange={(v) => onUpdateDesign({ primaryColor: v })} />
                <ModernColorPicker label="الثانوي" value={design.secondaryColor} onChange={(v) => onUpdateDesign({ secondaryColor: v })} />
                <ModernColorPicker label="الخلفية" value={design.accentColor} onChange={(v) => onUpdateDesign({ accentColor: v })} />
                <ModernColorPicker label="النصوص" value={design.textColor} onChange={(v) => onUpdateDesign({ textColor: v })} />
              </div>
            </div>

            {/* Logo Picker Section */}
            <div className="sidebar-section" style={{ 
              borderTop: '1px solid var(--sidebar-border)', 
              paddingTop: '1.25rem',
              gap: '1rem',
            }}>
              <label className="sidebar-label">شعار المؤسسة</label>

              {/* Predefined logos grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                {PREDEFINED_LOGOS.map((logo) => {
                  const isSelected = design.logoUrl === logo.url;
                  return (
                    <button
                      key={logo.id}
                      onClick={() => onUpdateDesign({ logoUrl: logo.url })}
                      title={logo.name}
                      style={{
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-lg)',
                        border: isSelected ? '2px solid var(--accent-blue)' : '2px solid var(--sidebar-border)',
                        backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.15)' : 'var(--sidebar-bg-light)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        aspectRatio: '1',
                        transition: 'all var(--transition-fast)',
                        boxShadow: isSelected ? '0 0 0 1px var(--accent-blue)' : 'none',
                      }}
                    >
                      <img
                        src={logo.url}
                        alt={logo.name}
                        style={{ width: '70%', height: '70%', objectFit: 'contain' }}
                      />
                    </button>
                  );
                })}

                {/* Custom upload button */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  title="رفع شعار مخصص"
                  style={{
                    padding: '0.5rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '2px dashed var(--sidebar-border)',
                    backgroundColor: 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    aspectRatio: '1',
                    color: 'var(--sidebar-text-muted)',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <ImageIcon size={18} />
                </button>
              </div>

              {/* Remove logo option */}
              {design.logoUrl && (
                <button
                  onClick={() => onUpdateDesign({ logoUrl: '' })}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#F87171',
                    background: 'rgba(248, 113, 113, 0.1)',
                    border: '1px solid rgba(248, 113, 113, 0.2)',
                    borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer',
                    textAlign: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <X size={12} />
                  إزالة الشعار
                </button>
              )}

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleLogoUpload}
                accept="image/*"
                className="hidden"
              />
            </div>

            {/* QR Code Settings */}
            <div className="sidebar-section" style={{ 
              borderTop: '1px solid var(--sidebar-border)', 
              paddingTop: '1.25rem',
              gap: '1rem',
            }}>
              <label className="sidebar-label">إعدادات إضافية</label>
              <InputField 
                label="رابط الـ QR" 
                value={design.qrUrl} 
                onChange={(v) => onUpdateDesign({ qrUrl: v })} 
              />
            </div>
          </div>
        )}

        {/* AI Tab */}
        {activeTab === 'ai' && (
          <div className="sidebar-section" style={{ gap: '1rem' }}>
            <div className="ai-card">
              <h3 className="ai-card-title">
                <Sparkles size={16} />
                توليد المحتوى بالذكاء الاصطناعي
              </h3>
              <p className="ai-card-desc">
                اكتب فكرة البرنامج التدريبي أو الإعلان وسنقوم بصياغة نصوص احترافية تناسب معايير المؤسسات.
              </p>
            </div>
            <textarea
              placeholder="مثال: برنامج تدريبي للخريجين في تخصصات الهندسة والذكاء الاصطناعي..."
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              className="input-field"
              style={{ 
                height: '12rem', 
                padding: '1rem', 
                resize: 'none',
                fontFamily: 'var(--font-tajawal)',
              }}
            />
            <button
              onClick={handleAiGenerate}
              disabled={isGenerating || !aiPrompt}
              className="primary-button"
              style={{
                opacity: isGenerating || !aiPrompt ? 0.7 : 1,
              }}
            >
              {isGenerating ? (
                <>
                  <div className="loader-spin" style={{ 
                    width: '1rem', 
                    height: '1rem', 
                    border: '2px solid rgba(255,255,255,0.3)', 
                    borderTopColor: 'white', 
                    borderRadius: '9999px' 
                  }}></div>
                  جاري التفكير...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  توليد المحتوى الآن
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Footer - Download Button */}
      <div className="sidebar-footer">
        <button
          onClick={handleDownloadClick}
          disabled={isDownloading}
          className="primary-button"
          style={{ 
            backgroundColor: 'var(--white)', 
            color: 'var(--charcoal-black)',
            boxShadow: isDownloading ? 'none' : '0 8px 24px rgba(255, 255, 255, 0.2)',
          }}
        >
          {isDownloading ? (
            <>
              <Loader2 className="loader-spin" size={18} />
              جاري التحميل...
            </>
          ) : (
            <>
              <Download size={18} />
              تحميل كصورة PNG
            </>
          )}
        </button>
      </div>
    </div>
  );
};

// Helper Components
const TabButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button
    onClick={onClick}
    className={`tab-button ${active ? 'active' : ''}`}
  >
    {icon}
    {label}
  </button>
);

const InputField = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => (
  <div className="input-field-container">
    <label className="sidebar-label">{label}</label>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="input-field"
      placeholder={`أدخل ${label}...`}
    />
  </div>
);

const ModernColorPicker = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => (
  <div className="input-field-container">
    <label className="sidebar-label" style={{ textAlign: 'right', display: 'block' }}>{label}</label>
    <div className="custom-color-input">
      <div className="color-preview-overlay" style={{ backgroundColor: value }}></div>
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="color-input-hidden"
      />
      <span className="color-hex">
        {value.toUpperCase()}
      </span>
    </div>
  </div>
);

export default Sidebar;
