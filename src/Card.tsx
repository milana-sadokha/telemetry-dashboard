type CardProps = {
    name: string
    value: string
}

function Card({ name, value }: CardProps) {
    return (
        <section className="card">
            <div className="card-name">{name}</div>
            <div className="card-value">{value}</div>
        </section>
    )
}

export default Card 
