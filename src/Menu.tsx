const items = ['Dashboard', 'Trend', 'Per core', 'Pamięć', 'Ustawienia']

function Menu() {
    return (
        <nav className="menu">
            <strong>Metrics Manager</strong>
            {items.map((item) => (
                <div key={item} className={item === 'Dashboard' ? 'item active' : 'item'}>
                    {item}
                </div>
            ))}
        </nav>
    )
}

export default Menu