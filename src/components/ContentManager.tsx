import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Film,
  ImagePlus,
  Link2,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  ArtistProfileData,
  GalleryCase,
  GalleryExhibit,
  GalleryGroup,
  GalleryMediaItem,
  GallerySlot,
  IconKey,
  ProjectItem,
  SectionId,
  SlotSize,
  SocialLink,
  SubProjectItem,
  TimelineItem,
} from '../types/profile';
import { ICON_OPTIONS } from './ArtistIcons';
import { DEFAULT_ARTWORK_DATA_URL } from '../data/defaultArtwork';
import { fileToCompressedDataUrl } from '../utils/htmlExporter';

interface ContentManagerProps {
  data: ArtistProfileData;
  onChange: (next: ArtistProfileData) => void;
  activeTab: SectionId;
  onSelectTab: (tab: SectionId) => void;
  focusedSlot?: { groupId: string; caseId: string; slotId: string } | null;
  onClearFocusedSlot: () => void;
  onClose: () => void;
}

const EDITOR_TABS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'about', label: 'About me' },
  { id: 'music', label: 'My Music' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'My Gallery' },
  { id: 'contact', label: 'Contact' },
];

const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

function moveItem<T>(arr: T[], idx: number, dir: -1 | 1): T[] {
  const target = idx + dir;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(idx, 1);
  copy.splice(target, 0, item);
  return copy;
}

const inputCls =
  'w-full rounded-lg bg-[#0d1f1d] border border-[#e8c47c]/30 px-3 py-2 text-sm text-[#f6e9cc] placeholder-[#d8c08e]/50 focus:outline-none focus:border-[#e8c47c]';
const labelCls = 'block text-xs font-display font-semibold text-[#e8c47c] mb-1';
const cardCls = 'rounded-xl border border-[#e8c47c]/25 bg-[#091c1a]/90 p-3.5 space-y-3';

export const ContentManager: React.FC<ContentManagerProps> = ({
  data,
  onChange,
  activeTab,
  onSelectTab,
  focusedSlot,
  onClearFocusedSlot,
  onClose,
}) => {
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [newAboutChip, setNewAboutChip] = useState('');
  const [newHobby, setNewHobby] = useState('');
  const [newProjChip, setNewProjChip] = useState<Record<string, string>>({});

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const url = await fileToCompressedDataUrl(file, 800, 0.86);
      onChange({
        ...data,
        home: { ...data.home, artworkUrl: url },
      });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Lỗi tải ảnh');
    } finally {
      e.target.value = '';
    }
  };

  const handleSlotUpload = async (
    groupId: string,
    caseId: string,
    slotId: string,
    file: File
  ) => {
    setUploadError(null);
    try {
      const url = await fileToCompressedDataUrl(file, 1000, 0.84);
      onChange({
        ...data,
        gallery: {
          ...data.gallery,
          groups: data.gallery.groups.map((g) =>
            g.id !== groupId
              ? g
              : {
                  ...g,
                  cases: g.cases.map((c) =>
                    c.id !== caseId
                      ? c
                      : {
                          ...c,
                          slots: c.slots.map((s) =>
                            s.id !== slotId ? s : { ...s, imageUrl: url }
                          ),
                        }
                  ),
                }
          ),
        },
      });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Lỗi tải ảnh');
    }
  };

  const readFileAsDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Không thể đọc tệp đã chọn.'));
      reader.onload = () => resolve(String(reader.result));
      reader.readAsDataURL(file);
    });

  const handleExhibitAddFiles = async (exhibitId: string, files: FileList) => {
    setUploadError(null);
    try {
      const newItems: GalleryMediaItem[] = [];
      for (const file of Array.from(files)) {
        const isVideo = file.type.startsWith('video/');
        const url = isVideo
          ? await readFileAsDataUrl(file)
          : await fileToCompressedDataUrl(file, 1200, 0.86);
        newItems.push({
          id: uid('med'),
          type: isVideo ? 'video' : 'image',
          url,
          caption: file.name.replace(/\.[^/.]+$/, ''),
        });
      }
      if (newItems.length === 0) return;
      onChange({
        ...data,
        gallery: {
          ...data.gallery,
          exhibits: data.gallery.exhibits.map((ex) =>
            ex.id === exhibitId ? { ...ex, media: [...ex.media, ...newItems] } : ex
          ),
        },
      });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Lỗi tải tệp');
    }
  };

  const handleExhibitReplaceMedia = async (
    exhibitId: string,
    mediaId: string,
    file: File
  ) => {
    setUploadError(null);
    try {
      const isVideo = file.type.startsWith('video/');
      const url = isVideo
        ? await readFileAsDataUrl(file)
        : await fileToCompressedDataUrl(file, 1200, 0.86);
      onChange({
        ...data,
        gallery: {
          ...data.gallery,
          exhibits: data.gallery.exhibits.map((ex) =>
            ex.id !== exhibitId
              ? ex
              : {
                  ...ex,
                  media: ex.media.map((m) =>
                    m.id === mediaId
                      ? { ...m, type: isVideo ? 'video' : 'image', url }
                      : m
                  ),
                }
          ),
        },
      });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Lỗi tải tệp');
    }
  };

  const updateSlot = (
    groupId: string,
    caseId: string,
    slotId: string,
    patch: Partial<GallerySlot>
  ) => {
    onChange({
      ...data,
      gallery: {
        ...data.gallery,
        groups: data.gallery.groups.map((g) =>
          g.id !== groupId
            ? g
            : {
                ...g,
                cases: g.cases.map((c) =>
                  c.id !== caseId
                    ? c
                    : {
                        ...c,
                        slots: c.slots.map((s) =>
                          s.id !== slotId ? s : { ...s, ...patch }
                        ),
                      }
                ),
              }
        ),
      },
    });
  };

  const renderSocialLinksEditor = (
    links: SocialLink[],
    onUpdateLinks: (next: SocialLink[]) => void,
    addLabel: string
  ) => (
    <div className="space-y-3">
      {links.map((link, idx) => (
        <div key={link.id} className={cardCls}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-display font-semibold text-[#f6e9cc]">
              {idx + 1}. {link.label || 'Liên kết mới'}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onUpdateLinks(moveItem(links, idx, -1))}
                disabled={idx === 0}
                className="p-1.5 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                aria-label="Lên"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onUpdateLinks(moveItem(links, idx, 1))}
                disabled={idx === links.length - 1}
                className="p-1.5 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                aria-label="Xuống"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onUpdateLinks(links.filter((l) => l.id !== link.id))}
                className="p-1.5 rounded text-red-300 hover:bg-red-500/20 cursor-pointer"
                aria-label="Xóa"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className={labelCls}>Tên hiển thị</label>
              <input
                className={inputCls}
                value={link.label}
                onChange={(e) =>
                  onUpdateLinks(
                    links.map((l) => (l.id === link.id ? { ...l, label: e.target.value } : l))
                  )
                }
              />
            </div>
            <div>
              <label className={labelCls}>Phụ đề nhỏ</label>
              <input
                className={inputCls}
                value={link.subtitle}
                onChange={(e) =>
                  onUpdateLinks(
                    links.map((l) => (l.id === link.id ? { ...l, subtitle: e.target.value } : l))
                  )
                }
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Đường dẫn (URL / mailto:)</label>
            <input
              className={inputCls}
              value={link.url}
              onChange={(e) =>
                onUpdateLinks(
                  links.map((l) => (l.id === link.id ? { ...l, url: e.target.value } : l))
                )
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className={labelCls}>Biểu tượng</label>
              <select
                className={inputCls}
                value={link.icon}
                onChange={(e) =>
                  onUpdateLinks(
                    links.map((l) =>
                      l.id === link.id ? { ...l, icon: e.target.value as IconKey } : l
                    )
                  )
                }
              >
                {ICON_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Màu nút</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={link.color}
                  onChange={(e) =>
                    onUpdateLinks(
                      links.map((l) => (l.id === link.id ? { ...l, color: e.target.value } : l))
                    )
                  }
                  className="h-9 w-12 rounded border border-[#e8c47c]/30 bg-transparent cursor-pointer"
                />
                <input
                  className={inputCls}
                  value={link.color}
                  onChange={(e) =>
                    onUpdateLinks(
                      links.map((l) => (l.id === link.id ? { ...l, color: e.target.value } : l))
                    )
                  }
                />
              </div>
            </div>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          onUpdateLinks([
            ...links,
            {
              id: uid('link'),
              label: 'Liên kết mới',
              subtitle: 'Xem thêm',
              url: 'https://',
              color: '#e8c47c',
              icon: 'gl',
            },
          ])
        }
        className="w-full py-2.5 px-4 rounded-lg border border-dashed border-[#e8c47c]/50 text-[#e8c47c] hover:bg-[#e8c47c]/10 text-sm font-display font-semibold flex items-center justify-center gap-2 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        {addLabel}
      </button>
    </div>
  );

  return (
    <aside className="flex flex-col h-full bg-[#091c1a]/95 border-l border-[#e8c47c]/35 text-[#f6e9cc] shadow-2xl">
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#e8c47c]/25 shrink-0">
        <div>
          <h2 className="font-display text-base font-bold text-[#e8c47c] m-0">
            Quản lí nội dung
          </h2>
          <p className="text-xs text-[#d8c08e] m-0">
            Chỉnh sửa trực tiếp và xem thay đổi ngay lập tức
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg text-[#f6e9cc] hover:bg-white/10 cursor-pointer"
          aria-label="Đóng trình quản lí"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto px-4 py-2.5 border-b border-[#e8c47c]/20 shrink-0 cms-scroll">
        {EDITOR_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              onClearFocusedSlot();
              onSelectTab(t.id);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-display font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === t.id
                ? 'bg-[#e8c47c] text-[#1d0b06]'
                : 'border border-[#e8c47c]/35 text-[#f6e9cc] hover:border-[#e8c47c]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {uploadError && (
        <div className="mx-4 mt-3 px-3 py-2 rounded-lg bg-red-950/80 border border-red-400/50 text-xs text-red-200 flex items-center justify-between">
          <span>{uploadError}</span>
          <button type="button" onClick={() => setUploadError(null)} className="ml-2 underline cursor-pointer">
            Đóng
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4 space-y-4 cms-scroll">
        {activeTab === 'home' && (
          <>
            <div className={cardCls}>
              <div className="flex items-center justify-between">
                <span className={labelCls}>Ảnh Artwork / Avatar</span>
                {data.home.artworkUrl !== DEFAULT_ARTWORK_DATA_URL && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        home: { ...data.home, artworkUrl: DEFAULT_ARTWORK_DATA_URL },
                      })
                    }
                    className="text-xs text-[#e8c47c] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> Dùng lại ảnh gốc
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={data.home.artworkUrl}
                  alt={data.home.artworkAlt}
                  className="w-16 h-16 rounded-xl object-cover border border-[#e8c47c]/60 shrink-0"
                />
                <div className="flex-1 space-y-2">
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    className="w-full py-2 px-3 rounded-lg bg-[#e8c47c] text-[#1d0b06] text-xs font-display font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-90"
                  >
                    <ImagePlus className="w-4 h-4" />
                    Tải ảnh mới từ máy
                  </button>
                  <input
                    className={inputCls}
                    placeholder="Mô tả ảnh (Alt text)"
                    value={data.home.artworkAlt}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        home: { ...data.home, artworkAlt: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </div>

            <div className={cardCls}>
              <div>
                <label className={labelCls}>Họ tên hiển thị (H1)</label>
                <input
                  className={inputCls}
                  value={data.home.fullName}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      home: { ...data.home, fullName: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Nghệ danh</label>
                <input
                  className={inputCls}
                  value={data.home.stageName}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      home: { ...data.home, stageName: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Vai trò / Tagline</label>
                <input
                  className={inputCls}
                  value={data.home.tagline}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      home: { ...data.home, tagline: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <div className={cardCls}>
              <h3 className="text-xs font-display font-bold text-[#e8c47c] m-0">
                Thương hiệu đầu trang & Chân trang
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className={labelCls}>Con dấu (Stamp)</label>
                  <input
                    className={inputCls}
                    value={data.brand.stamp}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        brand: { ...data.brand, stamp: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Phụ đề đầu trang</label>
                  <input
                    className={inputCls}
                    value={data.brand.subtitle}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        brand: { ...data.brand, subtitle: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Chân trang (Footer)</label>
                <input
                  className={inputCls}
                  value={data.brand.footer}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      brand: { ...data.brand, footer: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <div className={cardCls}>
              <h3 className="text-xs font-display font-bold text-[#e8c47c] m-0">
                Các nút điều hướng trên thẻ Trang chủ
              </h3>
              {data.home.pills.map((pill, idx) => (
                <div key={pill.id} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    className={`${inputCls} col-span-6`}
                    value={pill.label}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        home: {
                          ...data.home,
                          pills: data.home.pills.map((p) =>
                            p.id === pill.id ? { ...p, label: e.target.value } : p
                          ),
                        },
                      })
                    }
                  />
                  <select
                    className={`${inputCls} col-span-4`}
                    value={pill.target}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        home: {
                          ...data.home,
                          pills: data.home.pills.map((p) =>
                            p.id === pill.id
                              ? { ...p, target: e.target.value as SectionId }
                              : p
                          ),
                        },
                      })
                    }
                  >
                    {EDITOR_TABS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <div className="col-span-2 flex justify-end gap-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          home: {
                            ...data.home,
                            pills: moveItem(data.home.pills, idx, -1),
                          },
                        })
                      }
                      disabled={idx === 0}
                      className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          home: {
                            ...data.home,
                            pills: data.home.pills.filter((p) => p.id !== pill.id),
                          },
                        })
                      }
                      className="p-1 rounded text-red-300 hover:bg-red-500/20 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    home: {
                      ...data.home,
                      pills: [
                        ...data.home.pills,
                        { id: uid('pill'), label: 'Mục mới', target: 'about', icon: 'gl' },
                      ],
                    },
                  })
                }
                className="w-full py-2 rounded-lg border border-dashed border-[#e8c47c]/50 text-[#e8c47c] text-xs font-display font-semibold hover:bg-[#e8c47c]/10 cursor-pointer flex items-center justify-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Thêm nút điều hướng
              </button>
            </div>
          </>
        )}

        {activeTab === 'about' && (
          <>
            <div className={cardCls}>
              <div>
                <label className={labelCls}>Tiêu đề mục</label>
                <input
                  className={inputCls}
                  value={data.about.heading}
                  onChange={(e) =>
                    onChange({ ...data, about: { ...data.about, heading: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Thẻ thông tin nhanh (Chips)</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {data.about.chips.map((chip, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e8c47c]/15 border border-[#e8c47c]/40 text-xs"
                    >
                      {chip}
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            about: {
                              ...data.about,
                              chips: data.about.chips.filter((_, i) => i !== idx),
                            },
                          })
                        }
                        className="text-red-300 hover:text-red-200 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    className={inputCls}
                    placeholder="Thêm thẻ mới..."
                    value={newAboutChip}
                    onChange={(e) => setNewAboutChip(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newAboutChip.trim()) {
                        e.preventDefault();
                        onChange({
                          ...data,
                          about: {
                            ...data.about,
                            chips: [...data.about.chips, newAboutChip.trim()],
                          },
                        });
                        setNewAboutChip('');
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newAboutChip.trim()) return;
                      onChange({
                        ...data,
                        about: {
                          ...data.about,
                          chips: [...data.about.chips, newAboutChip.trim()],
                        },
                      });
                      setNewAboutChip('');
                    }}
                    className="px-3 rounded-lg bg-[#e8c47c] text-[#1d0b06] text-xs font-display font-bold cursor-pointer shrink-0"
                  >
                    Thêm
                  </button>
                </div>
              </div>
            </div>

            <div className={cardCls}>
              <h3 className="text-xs font-display font-bold text-[#e8c47c] m-0">
                Đoạn giới thiệu mở đầu
              </h3>
              <textarea
                rows={3}
                className={inputCls}
                value={data.about.introPrefix}
                onChange={(e) =>
                  onChange({ ...data, about: { ...data.about, introPrefix: e.target.value } })
                }
              />
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelCls}>Nghệ danh 1 (in đậm)</label>
                  <input
                    className={inputCls}
                    value={data.about.introHighlight1}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        about: { ...data.about, introHighlight1: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Nghệ danh 2 (in đậm)</label>
                  <input
                    className={inputCls}
                    value={data.about.introHighlight2}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        about: { ...data.about, introHighlight2: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <textarea
                rows={2}
                className={inputCls}
                value={data.about.introSuffix}
                onChange={(e) =>
                  onChange({ ...data, about: { ...data.about, introSuffix: e.target.value } })
                }
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-display font-bold text-[#e8c47c] m-0">
                  Dòng thời gian (Timeline)
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    const nextItem: TimelineItem = {
                      id: uid('tl'),
                      period: 'Mốc mới',
                      title: 'Tiêu đề cột mốc',
                      description: 'Mô tả chi tiết cột mốc...',
                    };
                    onChange({
                      ...data,
                      about: {
                        ...data.about,
                        timeline: [...data.about.timeline, nextItem],
                      },
                    });
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#e8c47c] text-[#1d0b06] text-xs font-display font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Thêm mốc
                </button>
              </div>
              {data.about.timeline.map((item, idx) => (
                <div key={item.id} className={cardCls}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-display font-semibold text-[#e8c47c]">
                      Mốc {idx + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            about: {
                              ...data.about,
                              timeline: moveItem(data.about.timeline, idx, -1),
                            },
                          })
                        }
                        disabled={idx === 0}
                        className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            about: {
                              ...data.about,
                              timeline: moveItem(data.about.timeline, idx, 1),
                            },
                          })
                        }
                        disabled={idx === data.about.timeline.length - 1}
                        className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            about: {
                              ...data.about,
                              timeline: data.about.timeline.filter((t) => t.id !== item.id),
                            },
                          })
                        }
                        className="p-1 rounded text-red-300 hover:bg-red-500/20 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className={labelCls}>Thời gian / Nhãn</label>
                      <input
                        className={inputCls}
                        value={item.period}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            about: {
                              ...data.about,
                              timeline: data.about.timeline.map((t) =>
                                t.id === item.id ? { ...t, period: e.target.value } : t
                              ),
                            },
                          })
                        }
                      />
                    </div>
                    <div className="col-span-2">
                      <label className={labelCls}>Tiêu đề</label>
                      <input
                        className={inputCls}
                        value={item.title}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            about: {
                              ...data.about,
                              timeline: data.about.timeline.map((t) =>
                                t.id === item.id ? { ...t, title: e.target.value } : t
                              ),
                            },
                          })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Nội dung</label>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={item.description}
                      onChange={(e) =>
                        onChange({
                          ...data,
                          about: {
                            ...data.about,
                            timeline: data.about.timeline.map((t) =>
                              t.id === item.id ? { ...t, description: e.target.value } : t
                            ),
                          },
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className={cardCls}>
              <div>
                <label className={labelCls}>Tiêu đề mục chia sẻ</label>
                <input
                  className={inputCls}
                  value={data.about.whyHeading}
                  onChange={(e) =>
                    onChange({ ...data, about: { ...data.about, whyHeading: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Nội dung chia sẻ</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={data.about.whyBody}
                  onChange={(e) =>
                    onChange({ ...data, about: { ...data.about, whyBody: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Sở thích / Lĩnh vực khám phá</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {data.about.hobbies.map((h, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e8c47c]/15 border border-[#e8c47c]/40 text-xs"
                    >
                      {h}
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            about: {
                              ...data.about,
                              hobbies: data.about.hobbies.filter((_, i) => i !== idx),
                            },
                          })
                        }
                        className="text-red-300 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    className={inputCls}
                    placeholder="Thêm sở thích..."
                    value={newHobby}
                    onChange={(e) => setNewHobby(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newHobby.trim()) return;
                      onChange({
                        ...data,
                        about: {
                          ...data.about,
                          hobbies: [...data.about.hobbies, newHobby.trim()],
                        },
                      });
                      setNewHobby('');
                    }}
                    className="px-3 rounded-lg bg-[#e8c47c] text-[#1d0b06] text-xs font-display font-bold cursor-pointer shrink-0"
                  >
                    Thêm
                  </button>
                </div>
              </div>
              <div>
                <label className={labelCls}>Trích dẫn (Blockquote)</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={data.about.quote}
                  onChange={(e) =>
                    onChange({ ...data, about: { ...data.about, quote: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Đoạn kết</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={data.about.closing}
                  onChange={(e) =>
                    onChange({ ...data, about: { ...data.about, closing: e.target.value } })
                  }
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'music' && (
          <>
            <div className={cardCls}>
              <div>
                <label className={labelCls}>Tên nghệ sĩ trên thẻ Music</label>
                <input
                  className={inputCls}
                  value={data.music.title}
                  onChange={(e) =>
                    onChange({ ...data, music: { ...data.music, title: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Phụ đề thẻ Music</label>
                <input
                  className={inputCls}
                  value={data.music.subtitle}
                  onChange={(e) =>
                    onChange({ ...data, music: { ...data.music, subtitle: e.target.value } })
                  }
                />
              </div>
            </div>
            <div>
              <h3 className="text-xs font-display font-bold text-[#e8c47c] mb-2">
                Liên kết nền tảng nhạc & Mạng xã hội (dùng chung cho Trang chủ & My Music)
              </h3>
              {renderSocialLinksEditor(
                data.socialLinks,
                (next) => onChange({ ...data, socialLinks: next }),
                'Thêm nền tảng mới'
              )}
            </div>
          </>
        )}

        {activeTab === 'projects' && (
          <>
            <div className={cardCls}>
              <label className={labelCls}>Tiêu đề mục Projects</label>
              <input
                className={inputCls}
                value={data.projects.heading}
                onChange={(e) =>
                  onChange({
                    ...data,
                    projects: { ...data.projects, heading: e.target.value },
                  })
                }
              />
            </div>

            {data.projects.items.map((proj, pIdx) => (
              <div key={proj.id} className={cardCls}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-display font-bold text-[#e8c47c]">
                    Dự án {pIdx + 1}: {proj.title}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          projects: {
                            ...data.projects,
                            items: moveItem(data.projects.items, pIdx, -1),
                          },
                        })
                      }
                      disabled={pIdx === 0}
                      className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          projects: {
                            ...data.projects,
                            items: moveItem(data.projects.items, pIdx, 1),
                          },
                        })
                      }
                      disabled={pIdx === data.projects.items.length - 1}
                      className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          projects: {
                            ...data.projects,
                            items: data.projects.items.filter((x) => x.id !== proj.id),
                          },
                        })
                      }
                      className="p-1 rounded text-red-300 hover:bg-red-500/20 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Tên dự án</label>
                  <input
                    className={inputCls}
                    value={proj.title}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        projects: {
                          ...data.projects,
                          items: data.projects.items.map((x) =>
                            x.id === proj.id ? { ...x, title: e.target.value } : x
                          ),
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Mô tả</label>
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={proj.description}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        projects: {
                          ...data.projects,
                          items: data.projects.items.map((x) =>
                            x.id === proj.id ? { ...x, description: e.target.value } : x
                          ),
                        },
                      })
                    }
                  />
                </div>

                <div>
                  <label className={labelCls}>Từ khóa (Chips)</label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {proj.chips.map((c, cIdx) => (
                      <span
                        key={cIdx}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#e8c47c]/15 border border-[#e8c47c]/40 text-xs"
                      >
                        {c}
                        <button
                          type="button"
                          onClick={() =>
                            onChange({
                              ...data,
                              projects: {
                                ...data.projects,
                                items: data.projects.items.map((x) =>
                                  x.id === proj.id
                                    ? { ...x, chips: x.chips.filter((_, i) => i !== cIdx) }
                                    : x
                                ),
                              },
                            })
                          }
                          className="text-red-300 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      className={inputCls}
                      placeholder="Thêm từ khóa..."
                      value={newProjChip[proj.id] || ''}
                      onChange={(e) =>
                        setNewProjChip({ ...newProjChip, [proj.id]: e.target.value })
                      }
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const val = (newProjChip[proj.id] || '').trim();
                        if (!val) return;
                        onChange({
                          ...data,
                          projects: {
                            ...data.projects,
                            items: data.projects.items.map((x) =>
                              x.id === proj.id ? { ...x, chips: [...x.chips, val] } : x
                            ),
                          },
                        });
                        setNewProjChip({ ...newProjChip, [proj.id]: '' });
                      }}
                      className="px-3 rounded-lg bg-[#e8c47c] text-[#1d0b06] text-xs font-display font-bold cursor-pointer shrink-0"
                    >
                      Thêm
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#e8c47c]/20 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-display font-semibold text-[#d8c08e]">
                      Mục con / Accordion ({proj.subProjects.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const sub: SubProjectItem = {
                          id: uid('sub'),
                          title: 'Sản phẩm mới',
                          defaultOpen: true,
                          paragraphs: ['Mô tả sản phẩm mới...'],
                          bullets: [],
                        };
                        onChange({
                          ...data,
                          projects: {
                            ...data.projects,
                            items: data.projects.items.map((x) =>
                              x.id === proj.id
                                ? { ...x, subProjects: [...x.subProjects, sub] }
                                : x
                            ),
                          },
                        });
                      }}
                      className="px-2 py-1 rounded bg-[#e8c47c]/20 border border-[#e8c47c]/40 text-[#e8c47c] text-xs font-display cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Thêm mục con
                    </button>
                  </div>

                  {proj.subProjects.map((sub) => (
                    <div
                      key={sub.id}
                      className="rounded-lg border border-[#e8c47c]/20 bg-black/25 p-2.5 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          className={inputCls}
                          placeholder="Tên mục con"
                          value={sub.title}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              projects: {
                                ...data.projects,
                                items: data.projects.items.map((x) =>
                                  x.id === proj.id
                                    ? {
                                        ...x,
                                        subProjects: x.subProjects.map((s) =>
                                          s.id === sub.id ? { ...s, title: e.target.value } : s
                                        ),
                                      }
                                    : x
                                ),
                              },
                            })
                          }
                        />
                        <input
                          className={`${inputCls} w-24`}
                          placeholder="Nhãn (v3.0)"
                          value={sub.tag || ''}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              projects: {
                                ...data.projects,
                                items: data.projects.items.map((x) =>
                                  x.id === proj.id
                                    ? {
                                        ...x,
                                        subProjects: x.subProjects.map((s) =>
                                          s.id === sub.id ? { ...s, tag: e.target.value } : s
                                        ),
                                      }
                                    : x
                                ),
                              },
                            })
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            onChange({
                              ...data,
                              projects: {
                                ...data.projects,
                                items: data.projects.items.map((x) =>
                                  x.id === proj.id
                                    ? {
                                        ...x,
                                        subProjects: x.subProjects.filter((s) => s.id !== sub.id),
                                      }
                                    : x
                                ),
                              },
                            })
                          }
                          className="p-1.5 rounded text-red-300 hover:bg-red-500/20 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <textarea
                        rows={2}
                        className={inputCls}
                        placeholder="Các đoạn văn (mỗi đoạn cách nhau bằng 1 dòng trống)"
                        value={sub.paragraphs.join('\n\n')}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            projects: {
                              ...data.projects,
                              items: data.projects.items.map((x) =>
                                x.id === proj.id
                                  ? {
                                      ...x,
                                      subProjects: x.subProjects.map((s) =>
                                        s.id === sub.id
                                          ? {
                                              ...s,
                                              paragraphs: e.target.value.split(/\n\s*\n/),
                                            }
                                          : s
                                      ),
                                    }
                                  : x
                              ),
                            },
                          })
                        }
                      />

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-[#d8c08e]">
                            Gạch đầu dòng ({sub.bullets.length})
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...data,
                                projects: {
                                  ...data.projects,
                                  items: data.projects.items.map((x) =>
                                    x.id === proj.id
                                      ? {
                                          ...x,
                                          subProjects: x.subProjects.map((s) =>
                                            s.id === sub.id
                                              ? {
                                                  ...s,
                                                  bullets: [
                                                    ...s.bullets,
                                                    { id: uid('bul'), lead: '', text: 'Tính năng mới...' },
                                                  ],
                                                }
                                              : s
                                          ),
                                        }
                                      : x
                                  ),
                                },
                              })
                            }
                            className="text-[11px] text-[#e8c47c] hover:underline cursor-pointer"
                          >
                            + Thêm dòng
                          </button>
                        </div>
                        {sub.bullets.map((b) => (
                          <div key={b.id} className="flex gap-1.5 items-start">
                            <input
                              className={`${inputCls} w-1/3`}
                              placeholder="Đậm đầu dòng"
                              value={b.lead}
                              onChange={(e) =>
                                onChange({
                                  ...data,
                                  projects: {
                                    ...data.projects,
                                    items: data.projects.items.map((x) =>
                                      x.id === proj.id
                                        ? {
                                            ...x,
                                            subProjects: x.subProjects.map((s) =>
                                              s.id === sub.id
                                                ? {
                                                    ...s,
                                                    bullets: s.bullets.map((bl) =>
                                                      bl.id === b.id
                                                        ? { ...bl, lead: e.target.value }
                                                        : bl
                                                    ),
                                                  }
                                                : s
                                            ),
                                          }
                                        : x
                                    ),
                                  },
                                })
                              }
                            />
                            <input
                              className={`${inputCls} flex-1`}
                              placeholder="Nội dung"
                              value={b.text}
                              onChange={(e) =>
                                onChange({
                                  ...data,
                                  projects: {
                                    ...data.projects,
                                    items: data.projects.items.map((x) =>
                                      x.id === proj.id
                                        ? {
                                            ...x,
                                            subProjects: x.subProjects.map((s) =>
                                              s.id === sub.id
                                                ? {
                                                    ...s,
                                                    bullets: s.bullets.map((bl) =>
                                                      bl.id === b.id
                                                        ? { ...bl, text: e.target.value }
                                                        : bl
                                                    ),
                                                  }
                                                : s
                                            ),
                                          }
                                        : x
                                    ),
                                  },
                                })
                              }
                            />
                            <button
                              type="button"
                              onClick={() =>
                                onChange({
                                  ...data,
                                  projects: {
                                    ...data.projects,
                                    items: data.projects.items.map((x) =>
                                      x.id === proj.id
                                        ? {
                                            ...x,
                                            subProjects: x.subProjects.map((s) =>
                                              s.id === sub.id
                                                ? {
                                                    ...s,
                                                    bullets: s.bullets.filter((bl) => bl.id !== b.id),
                                                  }
                                                : s
                                            ),
                                          }
                                        : x
                                    ),
                                  },
                                })
                              }
                              className="p-2 text-red-300 hover:bg-red-500/20 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => {
                const newProj: ProjectItem = {
                  id: uid('proj'),
                  title: 'Dự án mới',
                  description: 'Mô tả dự án mới...',
                  chips: ['Sáng tạo'],
                  subProjects: [],
                };
                onChange({
                  ...data,
                  projects: {
                    ...data.projects,
                    items: [...data.projects.items, newProj],
                  },
                });
              }}
              className="w-full py-2.5 px-4 rounded-lg border border-dashed border-[#e8c47c]/50 text-[#e8c47c] hover:bg-[#e8c47c]/10 text-sm font-display font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Thêm dự án mới
            </button>
          </>
        )}

        {activeTab === 'gallery' && (
          <>
            <div className={cardCls}>
              <div>
                <label className={labelCls}>Tiêu đề Gallery</label>
                <input
                  className={inputCls}
                  value={data.gallery.heading}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      gallery: { ...data.gallery, heading: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Lời giới thiệu</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={data.gallery.intro}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      gallery: { ...data.gallery, intro: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            {/* Exhibitions Manager */}
            <div className="space-y-3">
              <h3 className="text-xs font-display font-bold text-[#e8c47c] uppercase tracking-wider">
                Khung triển lãm
              </h3>

              {data.gallery.exhibits.map((exhibit, exIdx) => (
                <div key={exhibit.id} className={cardCls}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-display font-bold text-[#e8c47c] truncate">
                      Triển lãm #{exIdx + 1} ({exhibit.media.length} tệp)
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={exIdx === 0}
                        onClick={() =>
                          onChange({
                            ...data,
                            gallery: {
                              ...data.gallery,
                              exhibits: moveItem(data.gallery.exhibits, exIdx, -1),
                            },
                          })
                        }
                        className="p-1.5 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                        aria-label="Lên"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={exIdx === data.gallery.exhibits.length - 1}
                        onClick={() =>
                          onChange({
                            ...data,
                            gallery: {
                              ...data.gallery,
                              exhibits: moveItem(data.gallery.exhibits, exIdx, 1),
                            },
                          })
                        }
                        className="p-1.5 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                        aria-label="Xuống"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            gallery: {
                              ...data.gallery,
                              exhibits: data.gallery.exhibits.filter(
                                (ex) => ex.id !== exhibit.id
                              ),
                            },
                          })
                        }
                        className="p-1.5 rounded text-red-300 hover:bg-red-500/20 cursor-pointer"
                        title="Xóa khung triển lãm"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>Tên tác phẩm / triển lãm</label>
                    <input
                      className={inputCls}
                      value={exhibit.title}
                      onChange={(e) =>
                        onChange({
                          ...data,
                          gallery: {
                            ...data.gallery,
                            exhibits: data.gallery.exhibits.map((ex) =>
                              ex.id === exhibit.id ? { ...ex, title: e.target.value } : ex
                            ),
                          },
                        })
                      }
                    />
                  </div>

                  <div>
                    <label className={labelCls}>Giới thiệu &amp; câu chuyện</label>
                    <textarea
                      rows={7}
                      className={inputCls}
                      value={exhibit.description}
                      onChange={(e) =>
                        onChange({
                          ...data,
                          gallery: {
                            ...data.gallery,
                            exhibits: data.gallery.exhibits.map((ex) =>
                              ex.id === exhibit.id
                                ? { ...ex, description: e.target.value }
                                : ex
                            ),
                          },
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <label className={labelCls}>Danh sách ảnh &amp; video lướt xem</label>
                    {exhibit.media.map((item, mIdx) => (
                      <div
                        key={item.id}
                        className="rounded-lg border border-white/10 bg-black/25 p-2 space-y-2"
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="w-14 h-12 rounded overflow-hidden border border-[#e8c47c]/40 bg-black/50 shrink-0 relative grid place-items-center">
                            {item.url ? (
                              item.type === 'video' ? (
                                <>
                                  <video
                                    src={item.url}
                                    muted
                                    playsInline
                                    preload="metadata"
                                    className="w-full h-full object-cover opacity-80"
                                  />
                                  <Play className="w-4 h-4 text-[#e8c47c] absolute" />
                                </>
                              ) : (
                                <img
                                  src={item.url}
                                  alt={item.caption || `Mục ${mIdx + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              )
                            ) : (
                              <Film className="w-4 h-4 text-[#d8c08e]" />
                            )}
                          </div>

                          <div className="flex-1 min-w-0 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <select
                                className="rounded bg-[#0d1f1d] border border-[#e8c47c]/30 px-2 py-1 text-[11px] text-[#f6e9cc]"
                                value={item.type}
                                onChange={(e) =>
                                  onChange({
                                    ...data,
                                    gallery: {
                                      ...data.gallery,
                                      exhibits: data.gallery.exhibits.map((ex) =>
                                        ex.id !== exhibit.id
                                          ? ex
                                          : {
                                              ...ex,
                                              media: ex.media.map((m) =>
                                                m.id === item.id
                                                  ? {
                                                      ...m,
                                                      type: e.target.value as 'image' | 'video',
                                                    }
                                                  : m
                                              ),
                                            }
                                      ),
                                    },
                                  })
                                }
                              >
                                <option value="image">Ảnh</option>
                                <option value="video">Video</option>
                              </select>

                              <label className="px-2 py-1 rounded bg-[#e8c47c] text-[#1d0b06] text-[11px] font-display font-bold cursor-pointer hover:opacity-90">
                                Đổi tệp
                                <input
                                  type="file"
                                  accept="image/*,video/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const f = e.target.files?.[0];
                                    if (f) handleExhibitReplaceMedia(exhibit.id, item.id, f);
                                    e.target.value = '';
                                  }}
                                />
                              </label>

                              <div className="ml-auto flex items-center gap-0.5">
                                <button
                                  type="button"
                                  disabled={mIdx === 0}
                                  onClick={() =>
                                    onChange({
                                      ...data,
                                      gallery: {
                                        ...data.gallery,
                                        exhibits: data.gallery.exhibits.map((ex) =>
                                          ex.id === exhibit.id
                                            ? { ...ex, media: moveItem(ex.media, mIdx, -1) }
                                            : ex
                                        ),
                                      },
                                    })
                                  }
                                  className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                                  aria-label="Lên"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={mIdx === exhibit.media.length - 1}
                                  onClick={() =>
                                    onChange({
                                      ...data,
                                      gallery: {
                                        ...data.gallery,
                                        exhibits: data.gallery.exhibits.map((ex) =>
                                          ex.id === exhibit.id
                                            ? { ...ex, media: moveItem(ex.media, mIdx, 1) }
                                            : ex
                                        ),
                                      },
                                    })
                                  }
                                  className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                                  aria-label="Xuống"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onChange({
                                      ...data,
                                      gallery: {
                                        ...data.gallery,
                                        exhibits: data.gallery.exhibits.map((ex) =>
                                          ex.id === exhibit.id
                                            ? {
                                                ...ex,
                                                media: ex.media.filter((m) => m.id !== item.id),
                                              }
                                            : ex
                                        ),
                                      },
                                    })
                                  }
                                  className="p-1 rounded text-red-300 hover:bg-red-500/20 cursor-pointer"
                                  aria-label="Xóa"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            <input
                              className="w-full rounded bg-[#0d1f1d] border border-[#e8c47c]/25 px-2 py-1 text-xs text-[#f6e9cc] placeholder-[#d8c08e]/45"
                              placeholder="Chú thích ảnh/video..."
                              value={item.caption || ''}
                              onChange={(e) =>
                                onChange({
                                  ...data,
                                  gallery: {
                                    ...data.gallery,
                                    exhibits: data.gallery.exhibits.map((ex) =>
                                      ex.id !== exhibit.id
                                        ? ex
                                        : {
                                            ...ex,
                                            media: ex.media.map((m) =>
                                              m.id === item.id
                                                ? { ...m, caption: e.target.value }
                                                : m
                                            ),
                                          }
                                    ),
                                  },
                                })
                              }
                            />
                            <input
                              className="w-full rounded bg-[#0d1f1d] border border-[#e8c47c]/20 px-2 py-1 text-[11px] text-[#d8c08e] placeholder-[#d8c08e]/40"
                              placeholder="Đường dẫn ảnh/video..."
                              value={item.url}
                              onChange={(e) =>
                                onChange({
                                  ...data,
                                  gallery: {
                                    ...data.gallery,
                                    exhibits: data.gallery.exhibits.map((ex) =>
                                      ex.id !== exhibit.id
                                        ? ex
                                        : {
                                            ...ex,
                                            media: ex.media.map((m) =>
                                              m.id === item.id
                                                ? { ...m, url: e.target.value }
                                                : m
                                            ),
                                          }
                                    ),
                                  },
                                })
                              }
                            />
                          </div>
                        </div>
                      </div>
                    ))}

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <label className="py-1.5 px-2.5 rounded border border-dashed border-[#e8c47c]/50 text-xs text-[#e8c47c] hover:bg-[#e8c47c]/10 cursor-pointer flex items-center justify-center gap-1.5 font-display font-semibold">
                        <ImagePlus className="w-3.5 h-3.5" />
                        Tải ảnh / video
                        <input
                          type="file"
                          multiple
                          accept="image/*,video/*"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files?.length) {
                              handleExhibitAddFiles(exhibit.id, e.target.files);
                            }
                            e.target.value = '';
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const newItem: GalleryMediaItem = {
                            id: uid('med'),
                            type: 'image',
                            url: '',
                            caption: '',
                          };
                          onChange({
                            ...data,
                            gallery: {
                              ...data.gallery,
                              exhibits: data.gallery.exhibits.map((ex) =>
                                ex.id === exhibit.id
                                  ? { ...ex, media: [...ex.media, newItem] }
                                  : ex
                              ),
                            },
                          });
                        }}
                        className="py-1.5 px-2.5 rounded border border-dashed border-[#e8c47c]/35 text-xs text-[#d8c08e] hover:bg-[#e8c47c]/10 cursor-pointer flex items-center justify-center gap-1.5 font-display"
                      >
                        <Link2 className="w-3.5 h-3.5" />
                        Thêm URL
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => {
                  const nextExhibit: GalleryExhibit = {
                    id: uid('exh'),
                    title: 'Triển lãm mới',
                    description: 'Mô tả câu chuyện triển lãm...',
                    media: [],
                  };
                  onChange({
                    ...data,
                    gallery: {
                      ...data.gallery,
                      exhibits: [...data.gallery.exhibits, nextExhibit],
                    },
                  });
                }}
                className="w-full py-2.5 px-4 rounded-lg border border-dashed border-[#e8c47c]/50 text-[#e8c47c] hover:bg-[#e8c47c]/10 text-sm font-display font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Thêm khung triển lãm mới
              </button>
            </div>

            {data.gallery.groups.length > 0 && (
              <h3 className="text-xs font-display font-bold text-[#e8c47c] uppercase tracking-wider pt-2">
                Kệ trưng bày dạng lưới
              </h3>
            )}

            {data.gallery.groups.map((grp) => (
              <div key={grp.id} className={cardCls}>
                <div className="flex items-center justify-between gap-2">
                  <input
                    className={`${inputCls} font-display font-bold text-[#e8c47c]`}
                    value={grp.title}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        gallery: {
                          ...data.gallery,
                          groups: data.gallery.groups.map((g) =>
                            g.id === grp.id ? { ...g, title: e.target.value } : g
                          ),
                        },
                      })
                    }
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        gallery: {
                          ...data.gallery,
                          groups: data.gallery.groups.filter((g) => g.id !== grp.id),
                        },
                      })
                    }
                    className="p-2 rounded text-red-300 hover:bg-red-500/20 cursor-pointer shrink-0"
                    title="Xóa nhóm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {grp.cases.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-lg border border-[#e8c47c]/20 bg-black/25 p-2.5 space-y-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        className={inputCls}
                        placeholder="Tên tủ / thương hiệu (để trống nếu không cần)"
                        value={c.title}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            gallery: {
                              ...data.gallery,
                              groups: data.gallery.groups.map((g) =>
                                g.id === grp.id
                                  ? {
                                      ...g,
                                      cases: g.cases.map((cs) =>
                                        cs.id === c.id ? { ...cs, title: e.target.value } : cs
                                      ),
                                    }
                                  : g
                              ),
                            },
                          })
                        }
                      />
                      <select
                        className={`${inputCls} w-28`}
                        value={c.layout}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            gallery: {
                              ...data.gallery,
                              groups: data.gallery.groups.map((g) =>
                                g.id === grp.id
                                  ? {
                                      ...g,
                                      cases: g.cases.map((cs) =>
                                        cs.id === c.id
                                          ? { ...cs, layout: e.target.value as 'shelf' | 'bento' }
                                          : cs
                                      ),
                                    }
                                  : g
                              ),
                            },
                          })
                        }
                      >
                        <option value="shelf">Shelf</option>
                        <option value="bento">Bento</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            gallery: {
                              ...data.gallery,
                              groups: data.gallery.groups.map((g) =>
                                g.id === grp.id
                                  ? { ...g, cases: g.cases.filter((cs) => cs.id !== c.id) }
                                  : g
                              ),
                            },
                          })
                        }
                        className="p-2 text-red-300 hover:bg-red-500/20 rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      {c.slots.map((slot, sIdx) => {
                        const isFocused =
                          focusedSlot?.groupId === grp.id &&
                          focusedSlot?.caseId === c.id &&
                          focusedSlot?.slotId === slot.id;
                        return (
                          <div
                            key={slot.id}
                            className={`rounded-lg p-2 border transition-colors ${
                              isFocused
                                ? 'border-[#e8c47c] bg-[#e8c47c]/10'
                                : 'border-white/10 bg-black/20'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              {slot.imageUrl ? (
                                <img
                                  src={slot.imageUrl}
                                  alt={slot.caption || `Ô ${sIdx + 1}`}
                                  className="w-12 h-12 rounded object-cover border border-[#e8c47c]/50 shrink-0"
                                />
                              ) : (
                                <div className="w-12 h-12 rounded border border-dashed border-[#e8c47c]/40 grid place-items-center text-[10px] text-[#d8c08e] shrink-0">
                                  Ô {sIdx + 1}
                                </div>
                              )}
                              <div className="flex-1 min-w-0 space-y-1.5">
                                <div className="flex items-center gap-1.5">
                                  <label className="px-2.5 py-1 rounded bg-[#e8c47c] text-[#1d0b06] text-[11px] font-display font-bold cursor-pointer hover:opacity-90 shrink-0">
                                    {slot.imageUrl ? 'Đổi ảnh' : 'Tải ảnh'}
                                    <input
                                      type="file"
                                      accept="image/*"
                                      className="hidden"
                                      onChange={(e) => {
                                        const f = e.target.files?.[0];
                                        if (f) handleSlotUpload(grp.id, c.id, slot.id, f);
                                        e.target.value = '';
                                      }}
                                    />
                                  </label>
                                  {c.layout === 'bento' && (
                                    <select
                                      className="rounded bg-[#0d1f1d] border border-[#e8c47c]/30 px-2 py-1 text-[11px] text-[#f6e9cc]"
                                      value={slot.size}
                                      onChange={(e) =>
                                        updateSlot(grp.id, c.id, slot.id, {
                                          size: e.target.value as SlotSize,
                                        })
                                      }
                                    >
                                      <option value="normal">1x1</option>
                                      <option value="big">Lớn (2x2)</option>
                                      <option value="h">Nửa (2x2)</option>
                                      <option value="p">Rộng (4x2)</option>
                                    </select>
                                  )}
                                  {slot.imageUrl && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateSlot(grp.id, c.id, slot.id, {
                                          imageUrl: undefined,
                                        })
                                      }
                                      className="px-2 py-1 rounded text-[11px] text-amber-200 hover:bg-white/10 cursor-pointer"
                                    >
                                      Xóa ảnh
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onChange({
                                        ...data,
                                        gallery: {
                                          ...data.gallery,
                                          groups: data.gallery.groups.map((g) =>
                                            g.id === grp.id
                                              ? {
                                                  ...g,
                                                  cases: g.cases.map((cs) =>
                                                    cs.id === c.id
                                                      ? {
                                                          ...cs,
                                                          slots: cs.slots.filter(
                                                            (s) => s.id !== slot.id
                                                          ),
                                                        }
                                                      : cs
                                                  ),
                                                }
                                              : g
                                          ),
                                        },
                                      })
                                    }
                                    className="ml-auto p-1 text-red-300 hover:bg-red-500/20 rounded cursor-pointer"
                                    title="Xóa ô"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <input
                                  className="w-full rounded bg-[#0d1f1d] border border-[#e8c47c]/25 px-2 py-1 text-xs text-[#f6e9cc] placeholder-[#d8c08e]/45"
                                  placeholder="Chú thích món sưu tầm..."
                                  value={slot.caption || ''}
                                  onChange={(e) =>
                                    updateSlot(grp.id, c.id, slot.id, { caption: e.target.value })
                                  }
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          gallery: {
                            ...data.gallery,
                            groups: data.gallery.groups.map((g) =>
                              g.id === grp.id
                                ? {
                                    ...g,
                                    cases: g.cases.map((cs) =>
                                      cs.id === c.id
                                        ? {
                                            ...cs,
                                            slots: [
                                              ...cs.slots,
                                              { id: uid('slot'), size: 'normal' },
                                            ],
                                          }
                                        : cs
                                    ),
                                  }
                                : g
                            ),
                          },
                        })
                      }
                      className="w-full py-1.5 rounded border border-dashed border-[#e8c47c]/40 text-xs text-[#e8c47c] hover:bg-[#e8c47c]/10 cursor-pointer"
                    >
                      + Thêm ô trưng bày
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    const nextCase: GalleryCase = {
                      id: uid('case'),
                      title: 'Thương hiệu mới',
                      layout: 'shelf',
                      slots: Array.from({ length: 4 }, () => ({
                        id: uid('slot'),
                        size: 'normal',
                      })),
                    };
                    onChange({
                      ...data,
                      gallery: {
                        ...data.gallery,
                        groups: data.gallery.groups.map((g) =>
                          g.id === grp.id ? { ...g, cases: [...g.cases, nextCase] } : g
                        ),
                      },
                    });
                  }}
                  className="w-full py-2 rounded-lg border border-dashed border-[#e8c47c]/50 text-xs text-[#e8c47c] font-display font-semibold hover:bg-[#e8c47c]/10 cursor-pointer"
                >
                  + Thêm tủ / thương hiệu trong {grp.title}
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => {
                const nextGroup: GalleryGroup = {
                  id: uid('grp'),
                  title: 'Bộ sưu tập mới',
                  cases: [
                    {
                      id: uid('case'),
                      title: 'Kệ 1',
                      layout: 'shelf',
                      slots: Array.from({ length: 4 }, () => ({
                        id: uid('slot'),
                        size: 'normal',
                      })),
                    },
                  ],
                };
                onChange({
                  ...data,
                  gallery: {
                    ...data.gallery,
                    groups: [...data.gallery.groups, nextGroup],
                  },
                });
              }}
              className="w-full py-2.5 px-4 rounded-lg border border-dashed border-[#e8c47c]/50 text-[#e8c47c] hover:bg-[#e8c47c]/10 text-sm font-display font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Thêm nhóm Gallery mới
            </button>
          </>
        )}

        {activeTab === 'contact' && (
          <>
            <div className={cardCls}>
              <div>
                <label className={labelCls}>Tiêu đề Contact</label>
                <input
                  className={inputCls}
                  value={data.contact.heading}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, heading: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Lời nhắn mở đầu</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={data.contact.intro}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, intro: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <div>
              <h3 className="text-xs font-display font-bold text-[#e8c47c] mb-2">
                Kênh liên hệ
              </h3>
              {renderSocialLinksEditor(
                data.contact.links,
                (next) => onChange({ ...data, contact: { ...data.contact, links: next } }),
                'Thêm kênh liên hệ'
              )}
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
