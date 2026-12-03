import { useMemo, useState, type FC } from 'react';
import {
  ArrowUpRight,
  Building2,
  MapPin,
  Search,
} from 'lucide-react';
import type { Project } from '../types';

interface ProjectAtlasProps {
  projects: Project[];
  onOpenProject: (project: Project) => void;
  isLoading?: boolean;
}

type ProjectTypeFilter = 'All spaces' | 'Residential' | 'Commercial';

const markerPositions = [
  { left: '17%', top: '68%' },
  { left: '33%', top: '43%' },
  { left: '50%', top: '25%' },
  { left: '68%', top: '60%' },
  { left: '82%', top: '33%' },
  { left: '43%', top: '74%' },
  { left: '61%', top: '41%' },
  { left: '26%', top: '22%' },
  { left: '76%', top: '77%' },
  { left: '53%', top: '53%' },
  { left: '89%', top: '59%' },
  { left: '11%', top: '43%' },
  { left: '36%', top: '84%' },
];

const getProjectCity = (location: string) => {
  const placeNames = location.split(',').map((place) => place.trim()).filter(Boolean);
  return placeNames.length > 2 ? placeNames[1] : placeNames[0] || '';
};

export const ProjectAtlas: FC<ProjectAtlasProps> = ({
  projects,
  onOpenProject,
  isLoading = false,
}) => {
  const [typeFilter, setTypeFilter] = useState<ProjectTypeFilter>('All spaces');
  const [cityFilter, setCityFilter] = useState('All locations');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const locations = useMemo(
    () => [...new Set(projects.map((project) => getProjectCity(project.location)).filter(Boolean))].sort(),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const normalizedQuery = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesType =
        typeFilter === 'All spaces' ||
        (typeFilter === 'Commercial'
          ? project.category === 'Commercial'
          : project.category !== 'Commercial');
      const matchesCity =
        cityFilter === 'All locations' || getProjectCity(project.location) === cityFilter;
      const matchesSearch =
        !normalizedQuery ||
        [project.title, project.location, project.category, project.shortOverview, project.tagline]
          .filter((value): value is string => typeof value === 'string' && value.length > 0)
          .some((value) => value.toLowerCase().includes(normalizedQuery));

      return matchesType && matchesCity && matchesSearch;
    });
  }, [cityFilter, projects, search, typeFilter]);

  const activeProject =
    filteredProjects.find((project) => project.id === selectedId) || filteredProjects[0] || null;

  const setType = (type: ProjectTypeFilter) => {
    setTypeFilter(type);
    setSelectedId(null);
  };

  return (
    <section
      id="studio-atlas"
      className="relative overflow-hidden border-y border-[#E8DFD1] bg-[#F4F2EC] px-5 py-16 text-[#20231F] sm:px-10 sm:py-20 lg:px-16 lg:py-24"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#D9E7C8]/60 blur-3xl" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col gap-5 border-b border-[#20231F]/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6D5944] sm:text-xs">
              <span className="h-px w-7 bg-[#B8624B]" />
              The studio atlas · Maharashtra
            </p>
            <h2 className="max-w-2xl font-serif text-3xl font-light leading-tight sm:text-4xl lg:text-5xl">
              Find a space that
              <span className="italic text-[#B8624B]"> feels like yours.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#55554F] sm:text-sm">
            Explore the residential and commercial environments we have shaped across our
            region. Choose a marker or narrow the archive to find your starting point.
          </p>
        </div>

        <div className="mb-5 grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_auto]">
          <label className="flex min-h-12 items-center gap-3 border border-[#20231F]/15 bg-white px-4">
            <Search className="h-4 w-4 shrink-0 text-[#B8624B]" />
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setSelectedId(null);
              }}
              placeholder="Search projects, materials or locations"
              aria-label="Search projects"
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#77766F]"
            />
          </label>

          <div className="flex min-h-12 items-center gap-1 border border-[#20231F]/15 bg-white p-1">
            {(['All spaces', 'Residential', 'Commercial'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setType(filter)}
                aria-pressed={typeFilter === filter}
                className={`h-full px-3 text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors sm:px-4 ${
                  typeFilter === filter
                    ? 'bg-[#20231F] text-white'
                    : 'text-[#55554F] hover:bg-[#F4F2EC]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <label className="flex min-h-12 items-center gap-2 border border-[#20231F]/15 bg-white px-4">
            <MapPin className="h-4 w-4 shrink-0 text-[#B8624B]" />
            <select
              value={cityFilter}
              onChange={(event) => {
                setCityFilter(event.target.value);
                setSelectedId(null);
              }}
              aria-label="Filter by location"
              className="min-w-32 bg-transparent text-xs font-medium text-[#33342F] outline-none"
            >
              <option>All locations</option>
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid min-h-[440px] overflow-hidden border border-[#20231F]/15 bg-white lg:grid-cols-[1.15fr_0.85fr]">
          <div
            className="atlas-map relative min-h-[330px] overflow-hidden bg-[#E7E9DE] sm:min-h-[440px]"
            role="region"
            aria-label="Illustrated map of studio project locations"
          >
            <div className="atlas-park atlas-park--one" />
            <div className="atlas-park atlas-park--two" />
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 900 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="atlas-road atlas-road--wide" d="M-50 470 C170 380 280 450 470 305 S735 175 950 205" />
              <path className="atlas-road atlas-road--wide" d="M160 -40 C235 140 315 240 370 390 S450 540 510 650" />
              <path className="atlas-road atlas-road--thin" d="M-40 165 C180 220 315 80 500 126 S760 350 940 410" />
              <path className="atlas-road atlas-road--thin" d="M670 -30 C615 130 665 235 585 350 S690 500 770 650" />
              <path className="atlas-route" d="M140 425 C280 390 315 260 500 280 S700 350 760 220" />
            </svg>

            <span className="atlas-map-label atlas-map-label--north">NASHIK REGION</span>
            <span className="atlas-map-label atlas-map-label--west">MUMBAI</span>
            <span className="atlas-map-label atlas-map-label--east">KALYAN · THANE</span>
            <span className="atlas-map-caption">A studio-made guide · Not to scale</span>

            {filteredProjects.map((project, index) => {
              const position = markerPositions[index % markerPositions.length];
              const isSelected = project.id === activeProject?.id;

              return (
                <button
                  key={project.id}
                  type="button"
                  title={`${project.title} · ${project.location}`}
                  aria-label={`Preview ${project.title} in ${getProjectCity(project.location)}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(project.id)}
                  className={`atlas-marker ${isSelected ? 'atlas-marker--active' : ''}`}
                  style={position}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </button>
              );
            })}

            <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#45463F] shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#B8624B]" />
              {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} in view
            </div>
          </div>

          <div className="flex min-h-[400px] flex-col justify-between p-5 sm:p-7 lg:p-8">
            {activeProject ? (
              <>
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#6D5944]">
                      <Building2 className="h-3.5 w-3.5 text-[#B8624B]" />
                      {activeProject.category}
                    </span>
                    <span className="font-mono text-[10px] text-[#77766F]">
                      {String(filteredProjects.findIndex((project) => project.id === activeProject.id) + 1).padStart(2, '0')}
                      {' / '}
                      {String(filteredProjects.length).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-[#E8E3D8]">
                    <img
                      src={activeProject.heroImage}
                      alt={activeProject.title}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-white/90 px-3 py-1.5 text-[10px] font-medium text-[#29231F] backdrop-blur">
                      <MapPin className="h-3 w-3 text-[#B8624B]" />
                      {getProjectCity(activeProject.location)}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-light leading-tight text-[#20231F] sm:text-3xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#62625B] sm:text-sm">
                    {activeProject.shortOverview || activeProject.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject)}
                  className="mt-6 inline-flex min-h-12 items-center justify-between gap-4 bg-[#20231F] px-5 text-left text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B8624B]"
                >
                  Open project story
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <MapPin className="mb-3 h-6 w-6 text-[#B8624B]" />
                <h3 className="font-serif text-xl text-[#20231F]">
                  {isLoading ? 'Gathering the studio archive…' : 'No spaces found'}
                </h3>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#62625B]">
                  {isLoading
                    ? 'The project map will appear as soon as the archive is ready.'
                    : 'Try a different search or clear a filter to explore more of our work.'}
                </p>
                {!isLoading && projects.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setCityFilter('All locations');
                      setType('All spaces');
                    }}
                    className="mt-5 text-xs font-semibold uppercase tracking-[0.13em] text-[#B8624B] hover:text-[#20231F]"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
