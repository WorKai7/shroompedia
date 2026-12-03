import Label from "./Label"
import "./Card.css"

const Card = ({ entity }) => {
    const Sprite = `${import.meta.env.VITE_API_URL}/${entity.sprite}`
    const type = entity.name.endsWith("Shroom") ? entity.type : entity.isBoss === true ? "Boss" : null

    return (
        <div className={`card card-${type}`}>
            <img className={`sprite sprite-${type}`} src={Sprite} alt="Sprite" />
            <div className="card-header">
                <h2 className="name">{entity.name}</h2>
                {type !== null ? <Label type={type} /> : null}
            </div>
            <p className="desc">{entity.description}</p>
        </div>
    )
}

export default Card