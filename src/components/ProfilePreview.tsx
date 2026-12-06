import React, { useEffect, useRef, useState } from 'react';
import { X, Plus, Image as ImageIcon, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { ArtistProfileData, GalleryExhibit, GallerySlot, SectionId } from '../types/profile';
import { ArtistIcon } from './ArtistIcons';
import { GalleryExhibitCard, GalleryFortuneCard } from './GalleryExhibitCard';
import { resolveAssetUrl } from '../utils/assetUrl';

interface ProfilePreviewProps {
  data: ArtistProfileData;
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  isEditorOpen: boolean;
  onQuickEditSlot: (groupId: string, caseId: string, slotId: string) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'about', label: 'About me' },
  { id: 'music', label: 'My Music' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'My Gallery' },
  { id: 'contact', label: 'Contact' },
];

type LightboxState =
  | {
      kind: 'slot';
      slot: GallerySlot;
      groupTitle: string;
      caseTitle: string;
    }
  | {
      kind: 'exhibit';
      exhibit: GalleryExhibit;
      index: number;
    };

export const ProfilePreview: React.FC<ProfilePreviewProps> = ({
  data,
  activeSection,
  onSelectSection,
  isEditorOpen,
  onQuickEditSlot,
}) => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [openExhibitIndex, setOpenExhibitIndex] = useState<number | null>(null);
  const lbTouchStartX = useRef<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightbox) {
          setLightbox(null);
        } else if (openExhibitIndex !== null) {
          setOpenExhibitIndex(null);
        }
      } else if (lightbox?.kind === 'exhibit' && lightbox.exhibit.media.length > 1) {
        if (e.key === 'ArrowLeft') {
          setLightbox({
            ...lightbox,
            index: (lightbox.index - 1 + lightbox.exhibit.media.length) % lightbox.exhibit.media.length,
          });
        } else if (e.key === 'ArrowRight') {
          setLightbox({
            ...lightbox,
            index: (lightbox.index + 1) % lightbox.exhibit.media.length,
          });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, openExhibitIndex]);

  const artStyle: React.CSSProperties = {
    backgroundImage: `url("${data.home.artworkUrl}")`,
  };

  return (
    <div className="ap-shell">
      <header className="ap-brand mb-3">
        {data.brand.stamp && <span className="ap-stamp">{data.brand.stamp}</span>}
        <span className="ap-brand-sub">{(data.brand.subtitle || 'ARTIST PROFILE').toUpperCase()}</span>
      </header>

      <nav className="ap-nav" aria-label="Điều hướng">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={activeSection === item.id ? 'on' : ''}
            onClick={() => onSelectSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main>
        {activeSection === 'home' && (
          <section className="ap-view" id="home">
            <div className="ap-card">
              <div className="ap-av" style={artStyle} role="img" aria-label={data.home.artworkAlt} />
              <h1 className="ap-h1">{data.home.fullName}</h1>
              <p
                className="font-display font-semibold text-[15px] mt-1.5 mb-0.5"
                style={{ color: 'var(--mut)' }}
              >
                {data.home.stageName}
              </p>
              <p className="text-[13.5px] mb-3" style={{ color: 'var(--mut)' }}>
                {data.home.tagline}
              </p>
              <div className="ap-soc">
                {data.socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                  >
                    <ArtistIcon name={link.icon} />
                  </a>
                ))}
              </div>
              {data.home.pills.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  className="ap-pill"
                  onClick={() => onSelectSection(pill.target)}
                >
                  <b>
                    <ArtistIcon name={pill.icon} />
                  </b>
                  <span>{pill.label}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {activeSection === 'about' && (
          <section className="ap-view" id="about">
            <h2 className="ap-h2">{data.about.heading}</h2>
            <h1 className="ap-h1">{data.home.fullName}</h1>
            <p className="mt-1 mb-3.5" style={{ color: 'var(--mut)' }}>
              {data.home.tagline}
            </p>
            <div className="ap-chips">
              {data.about.chips.map((chip, idx) => (
                <span key={`${chip}-${idx}`}>{chip}</span>
              ))}
            </div>
            <p className="mb-3">
              {data.about.introPrefix}
              <b>{data.about.introHighlight1}</b>
              {data.about.introMiddle}
              <b>{data.about.introHighlight2}</b>
              {data.about.introSuffix}
            </p>

            <div className="ap-tl">
              {data.about.timeline.map((item) => (
                <div key={item.id} className="ap-tl-item">
                  <b>{item.period}</b>
                  <h3>{item.title}</h3>
                  <p className="m-0">{item.description}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full border border-[#e8c47c]/55 text-[#e8c47c] hover:bg-[#e8c47c] hover:text-[#1d0b06] text-xs font-display font-semibold transition-colors no-underline"
                    >
                      <span>{item.urlLabel || 'Trang Facebook'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            <h3 className="font-display text-[20px] font-bold mb-1.5">{data.about.whyHeading}</h3>
            <p className="mb-3">{data.about.whyBody}</p>

            <p className="mt-[18px] mb-3">{data.about.hobbiesLabel}</p>
            <div className="ap-chips">
              {data.about.hobbies.map((hobby, idx) => (
                <span key={`${hobby}-${idx}`}>{hobby}</span>
              ))}
            </div>

            <blockquote className="ap-quote">{data.about.quote}</blockquote>
            {data.about.closing.split('\n').filter(Boolean).map((para, idx) => (
              <p key={idx} className="mb-3">
                {para}
              </p>
            ))}
          </section>
        )}

        {activeSection === 'music' && (
          <section className="ap-view" id="music">
            <div className="ap-card m">
              <div className="ap-card-bg" style={artStyle} />
              <div className="ap-av" style={artStyle} role="img" aria-label={data.music.artworkAlt} />
              <h1 className="ap-h1">{data.music.title}</h1>
              <p
                className="font-display font-semibold text-[15px] mt-1 mb-0"
                style={{ color: 'var(--mut)' }}
              >
                {data.music.subtitle}
              </p>
              <div className="ap-soc">
                {data.socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                  >
                    <ArtistIcon name={link.icon} />
                  </a>
                ))}
              </div>
              <div>
                {data.socialLinks.map((link) => (
                  <a
                    key={link.id}
                    className="ap-pill"
                    style={
                      {
                        '--c': link.color || '#e8c47c',
                        '--bc': '#fff',
                      } as React.CSSProperties
                    }
                    href={link.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <b>
                      <ArtistIcon name={link.icon} />
                    </b>
                    <span>
                      {link.label}
                      <small>{link.subtitle}</small>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeSection === 'projects' && (
          <section className="ap-view" id="projects">
            <h2 className="ap-h2">{data.projects.heading}</h2>
            {data.projects.items.map((proj) => (
              <article key={proj.id} className="ap-proj">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="m-0">{proj.title}</h3>
                  {proj.url && (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#e8c47c]/65 bg-[#e8c47c]/10 text-[#e8c47c] hover:bg-[#e8c47c] hover:text-[#1d0b06] text-xs font-display font-semibold transition-colors no-underline shrink-0"
                    >
                      <ArtistIcon name="fb" />
                      <span>{proj.urlLabel || 'Fanpage Facebook'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <p className="mb-3">{proj.description}</p>
                {proj.chips.length > 0 && (
                  <div className="ap-chips">
                    {proj.chips.map((c, idx) => (
                      <span key={`${c}-${idx}`}>{c}</span>
                    ))}
                  </div>
                )}
                {proj.subProjects.map((sub) => (
                  <details key={sub.id} className="ap-details" open={sub.defaultOpen}>
                    <summary>
                      <span>
                        {sub.title}
                        {sub.tag && <span className="ap-tag">{sub.tag}</span>}
                      </span>
                    </summary>
                    {sub.paragraphs.map((p, idx) => (
                      <p key={idx} className="mb-3">
                        {p}
                      </p>
                    ))}
                    {sub.bullets.length > 0 && (
                      <ul>
                        {sub.bullets.map((b) => (
                          <li key={b.id}>
                            {b.lead && <b>{b.lead} </b>}
                            {b.text}
                          </li>
                        ))}
                      </ul>
                    )}
                    {(sub.noteTag || sub.noteText) && (
                      <p className="mb-3">
                        {sub.noteTag && (
                          <span className="ap-tag" style={{ marginLeft: 0, marginRight: 6 }}>
                            {sub.noteTag}
                          </span>
                        )}
                        {sub.noteText}
                      </p>
                    )}
                  </details>
                ))}
              </article>
            ))}
          </section>
        )}

        {activeSection === 'gallery' && (
          <section className="ap-view" id="gallery">
            <h2 className="ap-h2">{data.gallery.heading}</h2>
            <p className="mb-3" style={{ color: 'var(--mut)' }}>
              {data.gallery.intro}
            </p>

            {(data.gallery.exhibits || []).length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-5">
                {(data.gallery.exhibits || []).map((exhibit, idx) => (
                  <GalleryFortuneCard
                    key={exhibit.id}
                    exhibit={exhibit}
                    indexNumber={idx + 1}
                    onOpen={() => setOpenExhibitIndex(idx)}
                  />
                ))}
              </div>
            )}

            {data.gallery.groups.length > 0 && (
              <div>
                {data.gallery.groups.map((grp) => (
                  <div key={grp.id}>
                    <h3 className="ap-gh">{grp.title}</h3>
                    {grp.cases.map((c) => (
                      <div key={c.id} className="ap-case">
                        {c.title && <h4>{c.title}</h4>}
                        <div className={c.layout === 'bento' ? 'ap-bento' : 'ap-shelf'}>
                          {c.slots.map((slot) => {
                            const sizeClass = slot.size !== 'normal' ? ` ${slot.size}` : '';
                            return (
                              <div
                                key={slot.id}
                                role="button"
                                tabIndex={0}
                                className={`ap-slot${sizeClass} group`}
                                title={
                                  slot.imageUrl
                                    ? isEditorOpen
                                      ? 'Nhấn để chỉnh sửa ảnh ô này'
                                      : slot.caption || 'Xem ảnh lớn'
                                    : 'Nhấn để thêm ảnh vào tủ kính'
                                }
                                onClick={() => {
                                  if (isEditorOpen || !slot.imageUrl) {
                                    onQuickEditSlot(grp.id, c.id, slot.id);
                                  } else {
                                    setLightbox({
                                      kind: 'slot',
                                      slot,
                                      groupTitle: grp.title,
                                      caseTitle: c.title,
                                    });
                                  }
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    if (isEditorOpen || !slot.imageUrl) {
                                      onQuickEditSlot(grp.id, c.id, slot.id);
                                    } else {
                                      setLightbox({
                                        kind: 'slot',
                                        slot,
                                        groupTitle: grp.title,
                                        caseTitle: c.title,
                                      });
                                    }
                                  }
                                }}
                              >
                                {slot.imageUrl ? (
                                  <>
                                    <img
                                      src={resolveAssetUrl(slot.imageUrl)}
                                      alt={slot.caption || c.title || grp.title}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover rounded-[2px] block"
                                    />
                                    {(slot.caption || isEditorOpen) && (
                                      <div className="absolute inset-x-1.5 bottom-1.5 px-2 py-1 rounded bg-black/70 text-[#f6e9cc] text-[11px] font-display flex items-center justify-between gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="truncate">{slot.caption || 'Đã có ảnh'}</span>
                                        {isEditorOpen && <ImageIcon className="w-3 h-3 shrink-0 text-[#e8c47c]" />}
                                      </div>
                                    )}
                                  </>
                                ) : (
                                  <div className="ap-slot-empty">
                                    <b>
                                      <Plus className="w-5 h-5 mx-auto mb-0.5" />
                                    </b>
                                    Chờ ảnh
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeSection === 'contact' && (
          <section className="ap-view" id="contact">
            <div className="ap-card" style={{ paddingBottom: '14px' }}>
              <h2 className="ap-h2" style={{ marginTop: 0 }}>
                {data.contact.heading}
              </h2>
              <p className="mb-3" style={{ color: 'var(--mut)' }}>
                {data.contact.intro}
              </p>
              <div className="mt-5">
                {data.contact.links.map((link) => {
                  const isGold = link.color.toLowerCase() === '#e8c47c';
                  return (
                    <a
                      key={link.id}
                      className="ap-pill"
                      style={
                        {
                          '--c': link.color || '#e8c47c',
                          '--bc': isGold ? '#1d0b06' : '#fff',
                        } as React.CSSProperties
                      }
                      href={link.url || '#'}
                      target={link.url.startsWith('http') ? '_blank' : undefined}
                      rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      <b>
                        <ArtistIcon name={link.icon} />
                      </b>
                      <span>
                        {link.label}
                        <small>{link.subtitle}</small>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="mt-11 text-center text-[13px]" style={{ color: 'var(--mut)' }}>
        {data.brand.footer}
      </footer>

      {lightbox?.kind === 'slot' && lightbox.slot.imageUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#091c1a] border border-[#e8c47c]/50 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#e8c47c]/25">
              <div className="text-sm font-display text-[#e8c47c]">
                {lightbox.groupTitle}
                {lightbox.caseTitle ? ` · ${lightbox.caseTitle}` : ''}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-1.5 rounded-lg text-[#f6e9cc] hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black/50 flex items-center justify-center max-h-[75vh]">
              <img
                src={resolveAssetUrl(lightbox.slot.imageUrl)}
                alt={lightbox.slot.caption || lightbox.caseTitle || lightbox.groupTitle}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            {lightbox.slot.caption && (
              <div className="px-4 py-3 text-sm text-[#f6e9cc] border-t border-[#e8c47c]/20">
                {lightbox.slot.caption}
              </div>
            )}
          </div>
        </div>
      )}

      {openExhibitIndex !== null && data.gallery.exhibits[openExhibitIndex] && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 flex items-start justify-center"
          onClick={() => setOpenExhibitIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl my-auto py-2"
            onClick={(e) => e.stopPropagation()}
          >
            <GalleryExhibitCard
              exhibit={data.gallery.exhibits[openExhibitIndex]}
              exhibitNumber={openExhibitIndex + 1}
              onClose={() => setOpenExhibitIndex(null)}
              onOpenLightbox={(ex, startIndex) =>
                setLightbox({ kind: 'exhibit', exhibit: ex, index: startIndex })
              }
            />
          </div>
        </div>
      )}

      {lightbox?.kind === 'exhibit' && lightbox.exhibit.media[lightbox.index] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#091c1a] border border-[#e8c47c]/60 rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              lbTouchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (lbTouchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? lbTouchStartX.current;
              const delta = endX - lbTouchStartX.current;
              lbTouchStartX.current = null;
              if (Math.abs(delta) > 42 && lightbox.exhibit.media.length > 1) {
                setLightbox({
                  ...lightbox,
                  index:
                    delta < 0
                      ? (lightbox.index + 1) % lightbox.exhibit.media.length
                      : (lightbox.index - 1 + lightbox.exhibit.media.length) %
                        lightbox.exhibit.media.length,
                });
              }
            }}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#e8c47c]/25">
              <div className="text-sm font-display text-[#e8c47c] truncate">
                {lightbox.exhibit.title}
                <span className="text-[#d8c08e] ml-2 tabular-nums">
                  ({lightbox.index + 1}/{lightbox.exhibit.media.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-1.5 rounded-lg text-[#f6e9cc] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative bg-black flex items-center justify-center min-h-[300px] max-h-[75vh]">
              {lightbox.exhibit.media[lightbox.index].type === 'video' ? (
                <video
                  key={lightbox.exhibit.media[lightbox.index].id}
                  src={resolveAssetUrl(lightbox.exhibit.media[lightbox.index].url)}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vh] w-full object-contain"
                />
              ) : (
                <img
                  key={lightbox.exhibit.media[lightbox.index].id}
                  src={resolveAssetUrl(lightbox.exhibit.media[lightbox.index].url)}
                  alt={lightbox.exhibit.media[lightbox.index].caption || lightbox.exhibit.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto object-contain"
                />
              )}

              {lightbox.exhibit.media.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Trước"
                    onClick={() =>
                      setLightbox({
                        ...lightbox,
                        index:
                          (lightbox.index - 1 + lightbox.exhibit.media.length) %
                          lightbox.exhibit.media.length,
                      })
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 border border-[#e8c47c]/50 text-[#f6e9cc] grid place-items-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Tiếp theo"
                    onClick={() =>
                      setLightbox({
                        ...lightbox,
                        index: (lightbox.index + 1) % lightbox.exhibit.media.length,
                      })
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 border border-[#e8c47c]/50 text-[#f6e9cc] grid place-items-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            {lightbox.exhibit.media[lightbox.index].caption && (
              <div className="px-4 py-3 text-sm text-[#f6e9cc] border-t border-[#e8c47c]/20 font-display">
                {lightbox.exhibit.media[lightbox.index].caption}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
