import { $ as React } from './runtime.js'

export function ThemeButton({lang}) {
  const [light, setLight] = React.useState(document.documentElement.dataset.theme === 'light')
  const label = lang === 'zh' ? light ? '切换到黑金主题' : '切换到浅色主题'
    : light ? 'Use dark theme' : 'Use light theme'
  function toggle() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try { localStorage.setItem('portfolio-theme', theme) } catch {}
  }
  return <button className="theme-btn" aria-label={label} title={label} onClick={toggle}>
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      {light ? <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/> :
        <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>}
    </svg>
  </button>
}

export function ResumeLink({copy}) {
  return <a className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 border border-gold/10 hover:bg-gold/5" href={copy.info.cv} download>
    <span className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 text-gold">
      <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden="true">
        <path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>
      </svg>
    </span>
    <span><span className="block text-xs text-muted-foreground">PDF</span>{copy.cv}</span>
  </a>
}

const views = ['home', 'teach', 'class', 'grade']
export function ProjectScreens({labels}) {
  const [index, select] = React.useState(0)
  const src = '/edu-' + views[index] + '.jpg'
  return <figure className="screens">
    <a href={src} target="_blank" rel="noopener noreferrer">
      <img key={src} src={src} alt={'Intelligent_Edu · ' + labels[index]} width="1440" height="900" loading="lazy"/>
    </a>
    <figcaption>{labels.map((label, n) =>
      <button key={n} aria-pressed={index === n} onClick={() => select(n)}>{label}</button>
    )}</figcaption>
  </figure>
}
