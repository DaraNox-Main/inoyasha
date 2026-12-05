import { useEffect, useState } from 'react';
import { ArtistProfileData, SectionId } from './types/profile';
import { DEFAULT_PROFILE_DATA } from './data/defaultProfile';
import { ProfilePreview } from './components/ProfilePreview';
import { BackgroundMusic } from './components/BackgroundMusic';

const STORAGE_KEY = 'caino_artist_profile_v1';
const VALID_SECTIONS: SectionId[] = ['home', 'about', 'music', 'projects', 'gallery', 'contact'];

function mergeGalleryData(savedGallery?: Partial<ArtistProfileData['gallery']>): ArtistProfileData['gallery'] {
  if (!savedGallery) return DEFAULT_PROFILE_DATA.gallery;
  const hasExhibitsField = Array.isArray(savedGallery.exhibits);
  const savedGroups = Array.isArray(savedGallery.groups) ? savedGallery.groups : [];
  const allGroupsEmpty =
    savedGroups.length === 0 ||
    savedGroups.every((g) => g.cases.every((c) => c.slots.every((s) => !s.imageUrl)));

  return {
    ...DEFAULT_PROFILE_DATA.gallery,
    ...savedGallery,
    exhibits: hasExhibitsField ? savedGallery.exhibits! : DEFAULT_PROFILE_DATA.gallery.exhibits,
    groups: !hasExhibitsField && allGroupsEmpty ? DEFAULT_PROFILE_DATA.gallery.groups : savedGroups,
  };
}

function mergeAboutData(savedAbout?: Partial<ArtistProfileData['about']>): ArtistProfileData['about'] {
  if (!savedAbout) return DEFAULT_PROFILE_DATA.about;
  const isPreviousDefault =
    typeof savedAbout.introPrefix === 'string' &&
    savedAbout.introPrefix.startsWith('Nguyễn Minh Huy xuất thân từ xã Gio Linh');
  if (isPreviousDefault) return DEFAULT_PROFILE_DATA.about;
  const defaultById = new Map(DEFAULT_PROFILE_DATA.about.timeline.map((t) => [t.id, t]));
  const timeline = Array.isArray(savedAbout.timeline)
    ? savedAbout.timeline.map((item) => {
        const def = defaultById.get(item.id);
        return def && !item.url ? { ...item, url: def.url, urlLabel: def.urlLabel } : item;
      })
    : DEFAULT_PROFILE_DATA.about.timeline;
  return { ...DEFAULT_PROFILE_DATA.about, ...savedAbout, timeline };
}

function mergeProjectsData(
  savedProjects?: Partial<ArtistProfileData['projects']>
): ArtistProfileData['projects'] {
  if (!savedProjects) return DEFAULT_PROFILE_DATA.projects;
  const defaultById = new Map(DEFAULT_PROFILE_DATA.projects.items.map((p) => [p.id, p]));
  const items = Array.isArray(savedProjects.items)
    ? savedProjects.items.map((item) => {
        const def = defaultById.get(item.id);
        return def && !item.url ? { ...item, url: def.url, urlLabel: def.urlLabel } : item;
      })
    : DEFAULT_PROFILE_DATA.projects.items;
  return { ...DEFAULT_PROFILE_DATA.projects, ...savedProjects, items };
}

function mergeContactData(
  savedContact?: Partial<ArtistProfileData['contact']>
): ArtistProfileData['contact'] {
  if (!savedContact) return DEFAULT_PROFILE_DATA.contact;
  const existingLinks = Array.isArray(savedContact.links)
    ? savedContact.links
    : DEFAULT_PROFILE_DATA.contact.links;
  const missingDefaults = DEFAULT_PROFILE_DATA.contact.links.filter(
    (defLink) => !existingLinks.some((l) => l.id === defLink.id || l.url === defLink.url)
  );
  return {
    ...DEFAULT_PROFILE_DATA.contact,
    ...savedContact,
    links: [...existingLinks, ...missingDefaults],
  };
}

function loadSavedData(): ArtistProfileData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE_DATA;
    const parsed = JSON.parse(raw) as Partial<ArtistProfileData>;
    const brand = { ...DEFAULT_PROFILE_DATA.brand, ...(parsed.brand || {}) };
    if (brand.stamp === 'CÁ INO') brand.stamp = '';
    if (brand.subtitle === 'Artist profile') brand.subtitle = 'ARTIST PROFILE';
    if (brand.footer === '© 2026 Nguyễn Minh Huy – Cá Ino / InoYasha') {
      brand.footer = '© 2026 Nguyễn Minh Huy – Cá Ino // InoYasha';
    }
    return {
      ...DEFAULT_PROFILE_DATA,
      ...parsed,
      brand,
      home: { ...DEFAULT_PROFILE_DATA.home, ...(parsed.home || {}) },
      about: mergeAboutData(parsed.about),
      music: { ...DEFAULT_PROFILE_DATA.music, ...(parsed.music || {}) },
      projects: mergeProjectsData(parsed.projects),
      gallery: mergeGalleryData(parsed.gallery),
      contact: mergeContactData(parsed.contact),
    };
  } catch {
    return DEFAULT_PROFILE_DATA;
  }
}

function getSectionFromHash(): SectionId {
  const h = window.location.hash.replace(/^#/, '') as SectionId;
  return VALID_SECTIONS.includes(h) ? h : 'home';
}

export default function App() {
  const [data] = useState<ArtistProfileData>(loadSavedData);
  const [activeSection, setActiveSection] = useState<SectionId>(getSectionFromHash);

  useEffect(() => {
    const root = document.documentElement;
    if (data.theme === 'auto') {
      root.removeAttribute('data-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.toggle('dark', prefersDark);
    } else {
      root.setAttribute('data-theme', data.theme);
      root.classList.toggle('dark', data.theme === 'dark');
    }
  }, [data.theme]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveSection(getSectionFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectSection = (section: SectionId) => {
    setActiveSection(section);
    if (window.location.hash !== `#${section}`) {
      window.history.replaceState(null, '', `#${section}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="artist-canvas min-h-screen flex flex-col">
      <BackgroundMusic />
      <div className="relative z-10 flex-1">
        <ProfilePreview
          data={data}
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          isEditorOpen={false}
          onQuickEditSlot={() => {}}
        />
      </div>
    </div>
  );
}
