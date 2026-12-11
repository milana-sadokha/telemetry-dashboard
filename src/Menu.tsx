const items = ['Dashboard', 'Trend', 'Per core', 'Pamięć', 'Ustawienia']

type MenuProps = {
  theme: string
  onChange: (theme: string) => void
}

function Menu({ theme, onChange }: MenuProps) {
  return (
    <nav className="menu">
      <strong>Metrics Manager</strong>
      {items.map((item) => (
        <div key={item} className={item === 'Dashboard' ? 'item active' : 'item'}>
          {item}
        </div>
      ))}

      <div className="menu-footer">
        <div className="theme-switch">
          <button
            className={theme === 'light' ? 'on' : ''}
            onClick={() => onChange('light')}
          >
            Light
          </button>
          <button
            className={theme === 'dark' ? 'on' : ''}
            onClick={() => onChange('dark')}
          >
            Dark
          </button>
        </div>
        <small>v2026.3.0-rc2</small>
      </div>
    </nav>
  )
}

export default Menu