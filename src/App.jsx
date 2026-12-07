import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const FILTER_OPTIONS = [
  { id: 'all', label: '전체' },
  { id: 'foundation', label: '기초 웹 (4~5주)' },
  { id: 'interactive', label: '인터랙션 (6~8주)' },
  { id: 'apps', label: 'React · 보안 (9~12주)' },
  { id: 'deployed', label: '배포 완료' },
]

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredScheme() {
  try {
    const value = localStorage.getItem('color-scheme')
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function syncMetaColorScheme(override) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.content = override ?? 'light dark'
  }
}

function getSafeExternalUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return ''
  const trimmed = rawUrl.trim()
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : ''
  } catch {
    return ''
  }
}

function getScreenshotSrc(imageName) {
  if (!imageName || typeof imageName !== 'string') return ''
  const cleanName = imageName.trim().replace(/^\/+/, '')
  return cleanName ? `./screenshots/${cleanName}` : ''
}

function matchesFilter(project, filterId) {
  switch (filterId) {
    case 'foundation':
      return project.week >= 4 && project.week <= 5
    case 'interactive':
      return project.week >= 6 && project.week <= 8
    case 'apps':
      return project.week >= 9
    case 'deployed':
      return Boolean(getSafeExternalUrl(project.url))
    default:
      return true
  }
}

function ProjectPreview({ project, isPrimaryImage, hasError, onError }) {
  const screenshotSrc = getScreenshotSrc(project.image)
  const showImage = Boolean(screenshotSrc) && !hasError

  if (showImage) {
    return (
      <img
        className="project-card__media"
        src={screenshotSrc}
        alt={`${project.title} 실행 화면 스크린샷`}
        width={640}
        height={400}
        loading={isPrimaryImage ? undefined : 'lazy'}
        fetchPriority={isPrimaryImage ? 'high' : undefined}
        decoding="async"
        onError={onError}
      />
    )
  }

  return (
    <div className="project-card__media project-media-fallback" aria-hidden="true">
      <div className="media-fallback__chrome">
        <span className="media-fallback__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="media-fallback__repo">{project.repo}</span>
      </div>
      <div className="media-fallback__body">
        <span className="media-fallback__week">WEEK {String(project.week).padStart(2, '0')}</span>
        <strong className="media-fallback__title">{project.title}</strong>
        <span className="media-fallback__hint">
          {project.image ? '스크린샷을 불러올 수 없습니다' : '스크린샷 등록 예정'}
        </span>
      </div>
    </div>
  )
}

function ProjectCard({ project, index, failedImages, onImageError, onOpenDetail }) {
  const liveUrl = getSafeExternalUrl(project.url)
  const codeUrl = getSafeExternalUrl(project.code)
  const isDeployed = Boolean(liveUrl)
  const hasError = Boolean(failedImages[project.repo])

  return (
    <li className={`project-grid__item${index >= 3 ? ' is-below-fold' : ''}`}>
      <article className="project-card">
        <ProjectPreview
          project={project}
          isPrimaryImage={index === 0}
          hasError={hasError}
          onError={() => onImageError(project.repo)}
        />

        <header className="project-card__header">
          <div className="project-card__meta">
            <span className="badge badge--week">{project.week}주차</span>
            <span className={`badge ${isDeployed ? 'badge--live' : 'badge--pending'}`}>
              {isDeployed ? '배포 완료' : '준비 중'}
            </span>
          </div>
          <h3 className="project-card__title">{project.title}</h3>
        </header>

        <div className="project-card__content">
          <p className={`project-card__summary${project.summary ? '' : ' is-placeholder'}`}>
            {project.summary || '한 줄 설명이 아직 입력되지 않았습니다.'}
          </p>

          <dl className="project-card__learned">
            <dt>배운 점</dt>
            <dd className={project.learned ? '' : 'is-placeholder'}>
              {project.learned || '이 결과물에서 배운 점을 src/data/projects.js에 기록해 보세요.'}
            </dd>
          </dl>

          {Array.isArray(project.tools) && project.tools.length > 0 && (
            <ul className="tool-list" role="list" aria-label={`${project.title} 사용 도구`}>
              {project.tools.map((tool) => (
                <li key={tool} className="tool-pill">
                  {tool}
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="project-card__footer">
          <div className="project-card__links">
            {isDeployed ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                배포 사이트
                <span className="visually-hidden"> ({project.title}, 새 창에서 열림)</span>
              </a>
            ) : (
              <span className="btn btn--disabled" aria-label={`${project.title} 배포 준비 중`}>
                준비 중
              </span>
            )}

            {codeUrl ? (
              <a
                href={codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                저장소
                <span className="visually-hidden"> ({project.title} 코드, 새 창에서 열림)</span>
              </a>
            ) : (
              <span className="btn btn--disabled" aria-label={`${project.title} 저장소 미입력`}>
                저장소 미입력
              </span>
            )}
          </div>

          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => onOpenDetail(project)}
          >
            상세 보기
            <span className="visually-hidden"> — {project.title}</span>
          </button>
        </footer>
      </article>
    </li>
  )
}

function TimelineItem({ project, failedImages, onImageError, onOpenDetail }) {
  const liveUrl = getSafeExternalUrl(project.url)
  const codeUrl = getSafeExternalUrl(project.code)
  const screenshotSrc = getScreenshotSrc(project.image)
  const showImage = Boolean(screenshotSrc) && !failedImages[project.repo]

  return (
    <li className="timeline__item">
      <div className="timeline__marker" aria-hidden="true">
        <span>{project.week}주</span>
      </div>
      <article className="timeline__card">
        {showImage && (
          <img
            className="timeline__thumb"
            src={screenshotSrc}
            alt={`${project.title} 스크린샷`}
            width={480}
            height={300}
            loading="lazy"
            decoding="async"
            onError={() => onImageError(project.repo)}
          />
        )}

        <header className="timeline__header">
          <div className="project-card__meta">
            <span className="badge badge--week">{project.week}주차</span>
            <span className={`badge ${liveUrl ? 'badge--live' : 'badge--pending'}`}>
              {liveUrl ? '배포 완료' : '준비 중'}
            </span>
          </div>
          <h3>{project.title}</h3>
        </header>

        <div className="timeline__body">
          <p className={project.summary ? '' : 'is-placeholder'}>
            {project.summary || '한 줄 설명이 아직 입력되지 않았습니다.'}
          </p>
          <p className={`timeline__learned${project.learned ? '' : ' is-placeholder'}`}>
            <strong>배운 점:</strong>{' '}
            {project.learned || 'src/data/projects.js에서 회고를 추가하세요.'}
          </p>
          {Array.isArray(project.tools) && project.tools.length > 0 && (
            <ul className="tool-list" role="list" aria-label={`${project.title} 사용 도구`}>
              {project.tools.map((tool) => (
                <li key={tool} className="tool-pill">
                  {tool}
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="timeline__footer">
          {liveUrl ? (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              배포 사이트
              <span className="visually-hidden"> ({project.title}, 새 창에서 열림)</span>
            </a>
          ) : (
            <span className="btn btn--disabled">준비 중</span>
          )}
          {codeUrl && (
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              저장소
              <span className="visually-hidden"> ({project.title} 코드, 새 창에서 열림)</span>
            </a>
          )}
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => onOpenDetail(project)}
          >
            상세 보기
            <span className="visually-hidden"> — {project.title}</span>
          </button>
        </footer>
      </article>
    </li>
  )
}

function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [selectedProject, setSelectedProject] = useState(null)
  const [failedImages, setFailedImages] = useState({})
  const [schemeOverride, setSchemeOverride] = useState(() => getStoredScheme())
  const [systemScheme, setSystemScheme] = useState(() => getSystemScheme())

  const dialogRef = useRef(null)
  const dialogTitleId = useId()
  const renderedScheme = schemeOverride ?? systemScheme

  useEffect(() => {
    const displayName = profile.name?.trim()
    document.title = displayName ? `${displayName} — 웹콘텐츠 포트폴리오` : '나의 웹콘텐츠 포트폴리오'
  }, [])

  useEffect(() => {
    syncMetaColorScheme(schemeOverride)

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleMediaChange = (event) => {
      setSystemScheme(event.matches ? 'dark' : 'light')
    }

    const handleStorage = (event) => {
      if (event.key === 'color-scheme') {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null
        setSchemeOverride(next)
        syncMetaColorScheme(next)
      }
    }

    mediaQuery.addEventListener('change', handleMediaChange)
    window.addEventListener('storage', handleStorage)
    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [schemeOverride])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedProject && !dialog.open) {
      dialog.showModal()
    }
  }, [selectedProject])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const handlePointerDown = (event) => {
      pressedOutside = isOutside(event)
    }
    const handlePointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', handlePointerDown)
    dialog.addEventListener('pointerup', handlePointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown)
      dialog.removeEventListener('pointerup', handlePointerUp)
    }
  }, [])

  const stats = useMemo(() => {
    const total = projects.length
    const deployed = projects.filter((p) => Boolean(getSafeExternalUrl(p.url))).length
    const weeks = projects.map((p) => p.week).filter((w) => Number.isFinite(w))
    const minWeek = weeks.length ? Math.min(...weeks) : 4
    const maxWeek = weeks.length ? Math.max(...weeks) : 12
    const uniqueTools = new Set(projects.flatMap((p) => (Array.isArray(p.tools) ? p.tools : [])))

    return {
      total,
      deployed,
      pending: total - deployed,
      weekRange: `${minWeek}~${maxWeek}주차`,
      toolCount: uniqueTools.size,
      tools: Array.from(uniqueTools),
    }
  }, [])

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter],
  )

  const handleToggleScheme = () => {
    const currentSystem = getSystemScheme()
    const target = renderedScheme === 'dark' ? 'light' : 'dark'
    const nextOverride = target === currentSystem ? null : target

    try {
      if (nextOverride) {
        localStorage.setItem('color-scheme', nextOverride)
      } else {
        localStorage.removeItem('color-scheme')
      }
    } catch {
      // Ignore storage errors; still apply theme to current document
    }

    setSchemeOverride(nextOverride)
    syncMetaColorScheme(nextOverride)
  }

  const handleImageError = (repo) => {
    setFailedImages((prev) => (prev[repo] ? prev : { ...prev, [repo]: true }))
  }

  const handleDialogClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = ''
    }
    setSelectedProject(null)
  }

  const profileGithubUrl = getSafeExternalUrl(profile.github)
  const selectedLiveUrl = selectedProject ? getSafeExternalUrl(selectedProject.url) : ''
  const selectedCodeUrl = selectedProject ? getSafeExternalUrl(selectedProject.code) : ''
  const selectedScreenshot = selectedProject ? getScreenshotSrc(selectedProject.image) : ''

  return (
    <div id="top" className="page-shell">
      <a href="#main-content" className="skip-link">
        본문으로 건너뛰기
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <a href="#top" className="site-brand">
            <span className="site-brand__mark" aria-hidden="true">
              {'</>'}
            </span>
            <span>웹콘텐츠 포트폴리오</span>
          </a>

          <nav className="site-nav" aria-label="페이지 섹션">
            <a href="#about">소개</a>
            <a href="#projects">결과물</a>
            <a href="#journey">성장 기록</a>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={handleToggleScheme}
            aria-label={renderedScheme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
          >
            <span className="theme-toggle__icon" aria-hidden="true">
              {renderedScheme === 'dark' ? '☀' : '☾'}
            </span>
            <span className="theme-toggle__label">
              {renderedScheme === 'dark' ? '라이트 모드' : '다크 모드'}
            </span>
          </button>
        </div>
      </header>

      <main id="main-content" className="main-content">
        <section id="about" className="hero-section" aria-labelledby="portfolio-title">
          <div className="hero-card">
            <div className="hero-card__intro">
              <p className="hero-eyebrow">2026 웹콘텐츠 제작 · 13주차 포트폴리오</p>
              <h1 id="portfolio-title" tabIndex={-1} className="hero-title">
                {profile.name?.trim() || '이름을 입력하세요'}
              </h1>
              <p className="hero-description">
                {profile.intro?.trim() ||
                  'src/data/projects.js에서 한 줄 소개를 입력하면 이곳에 표시됩니다. 4주차부터 12주차까지 만든 웹 결과물과 배운 점을 한곳에 모았습니다.'}
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn--primary">
                  결과물 {stats.total}개 보기
                </a>
                {profileGithubUrl && (
                  <a
                    href={profileGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary"
                  >
                    GitHub 프로필
                    <span className="visually-hidden"> (새 창에서 열림)</span>
                  </a>
                )}
              </div>
            </div>

            <dl className="hero-stats" aria-label="포트폴리오 요약 지표">
              <div className="stat-tile">
                <dt>전체 결과물</dt>
                <dd>{stats.total}개</dd>
              </div>
              <div className="stat-tile">
                <dt>배포 완료</dt>
                <dd>{stats.deployed}개</dd>
              </div>
              <div className="stat-tile">
                <dt>실습 기간</dt>
                <dd>{stats.weekRange}</dd>
              </div>
              <div className="stat-tile">
                <dt>활용 도구</dt>
                <dd>{stats.toolCount}종</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="projects" className="projects-section" aria-labelledby="projects-heading">
          <div className="section-header">
            <div>
              <h2 id="projects-heading" className="section-title">
                주차별 결과물 ({projects.length}개)
              </h2>
              <p className="section-subtitle">
                카드를 클릭하거나 &ldquo;상세 보기&rdquo;를 누르면 배운 점과 결과물 정보를 자세히 볼 수 있습니다.
              </p>
            </div>

            <div className="view-switch" role="group" aria-label="보기 방식 선택">
              <button
                type="button"
                className={`switch-btn${viewMode === 'grid' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
              >
                카드 갤러리
              </button>
              <button
                type="button"
                className={`switch-btn${viewMode === 'timeline' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'timeline'}
                onClick={() => setViewMode('timeline')}
              >
                주차별 타임라인
              </button>
            </div>
          </div>

          <div className="filter-bar" role="group" aria-label="결과물 필터">
            {FILTER_OPTIONS.map((option) => {
              const count = projects.filter((p) => matchesFilter(p, option.id)).length
              const isSelected = activeFilter === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`filter-pill${isSelected ? ' is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                >
                  <span>{option.label}</span>
                  <span className="filter-pill__count">{count}</span>
                </button>
              )
            })}
          </div>

          <p className="results-status" aria-live="polite">
            전체 {projects.length}개 중 <strong>{filteredProjects.length}개</strong> 결과물을 표시하고 있습니다.
          </p>

          {filteredProjects.length === 0 ? (
            <div className="empty-state">
              <p>선택한 조건에 해당하는 결과물이 아직 없습니다.</p>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setActiveFilter('all')}
              >
                전체 결과물 보기
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <ul className="project-grid" role="list">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.repo}
                  project={project}
                  index={index}
                  failedImages={failedImages}
                  onImageError={handleImageError}
                  onOpenDetail={setSelectedProject}
                />
              ))}
            </ul>
          ) : (
            <ol className="timeline-list" role="list">
              {filteredProjects.map((project) => (
                <TimelineItem
                  key={project.repo}
                  project={project}
                  failedImages={failedImages}
                  onImageError={handleImageError}
                  onOpenDetail={setSelectedProject}
                />
              ))}
            </ol>
          )}
        </section>

        <section id="journey" className="journey-section" aria-labelledby="journey-heading">
          <div className="journey-card">
            <h2 id="journey-heading" className="section-title">
              사용한 기술과 도구 모음
            </h2>
            <p className="section-subtitle">
              한 학기 동안 각 결과물에 활용한 AI 도구, 프론트엔드 기술, 배포 플랫폼 목록입니다.
            </p>
            <ul className="tool-cloud" role="list" aria-label="전체 활용 도구">
              {stats.tools.map((tool) => (
                <li key={tool} className="tool-cloud__item">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          {profile.name?.trim() || '포트폴리오 작성자'} · 한국폴리텍대학 강서캠퍼스 사이버보안과 웹콘텐츠 제작
        </p>
      </footer>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby={dialogTitleId}
        {...{ closedby: 'any' }}
        onClose={handleDialogClose}
      >
        {selectedProject && (
          <div className="project-dialog__body">
            <header className="project-dialog__header">
              <div>
                <div className="project-card__meta">
                  <span className="badge badge--week">{selectedProject.week}주차</span>
                  <span className={`badge ${selectedLiveUrl ? 'badge--live' : 'badge--pending'}`}>
                    {selectedLiveUrl ? '배포 완료' : '준비 중'}
                  </span>
                </div>
                <h1 id={dialogTitleId} className="project-dialog__title">
                  {selectedProject.title}
                </h1>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  className="dialog-close-btn"
                  aria-label="상세 창 닫기"
                  autoFocus
                >
                  닫기
                </button>
              </form>
            </header>

            {selectedScreenshot && !failedImages[selectedProject.repo] ? (
              <img
                className="project-dialog__media"
                src={selectedScreenshot}
                alt={`${selectedProject.title} 실행 화면`}
                width={800}
                height={500}
                fetchPriority="low"
                decoding="async"
                onError={() => handleImageError(selectedProject.repo)}
              />
            ) : (
              <div className="project-dialog__media project-media-fallback" aria-hidden="true">
                <div className="media-fallback__chrome">
                  <span className="media-fallback__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="media-fallback__repo">{selectedProject.repo}</span>
                </div>
                <div className="media-fallback__body">
                  <span className="media-fallback__week">
                    WEEK {String(selectedProject.week).padStart(2, '0')}
                  </span>
                  <strong className="media-fallback__title">{selectedProject.title}</strong>
                  <span className="media-fallback__hint">스크린샷 준비 중</span>
                </div>
              </div>
            )}

            <dl className="project-dialog__details">
              <div>
                <dt>한 줄 설명</dt>
                <dd>{selectedProject.summary || '아직 입력되지 않았습니다.'}</dd>
              </div>
              <div>
                <dt>배운 점</dt>
                <dd>{selectedProject.learned || '아직 입력되지 않았습니다.'}</dd>
              </div>
              <div>
                <dt>저장소 이름</dt>
                <dd>
                  <code>{selectedProject.repo}</code>
                </dd>
              </div>
            </dl>

            {Array.isArray(selectedProject.tools) && selectedProject.tools.length > 0 && (
              <ul className="tool-list" role="list" aria-label="사용 도구">
                {selectedProject.tools.map((tool) => (
                  <li key={tool} className="tool-pill">
                    {tool}
                  </li>
                ))}
              </ul>
            )}

            <footer className="project-dialog__footer">
              {selectedLiveUrl ? (
                <a
                  href={selectedLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  배포 사이트 열기
                </a>
              ) : (
                <span className="btn btn--disabled">배포 준비 중</span>
              )}

              {selectedCodeUrl && (
                <a
                  href={selectedCodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  GitHub 저장소 열기
                </a>
              )}
            </footer>
          </div>
        )}
      </dialog>
    </div>
  )
}

export default App
