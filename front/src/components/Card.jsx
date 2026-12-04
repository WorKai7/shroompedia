import Label from "./Label"
import "./Card.css"
import { NavLink } from "react-router"
import Button from "./Button"

const Card = ({ entity }) => {
    const Sprite = `${import.meta.env.VITE_API_URL}/${entity.sprite}`
    const entityType = entity.name.endsWith("Shroom") ? "shrooms" : "enemies"
    const type = entityType === "shrooms" ? entity.type : entity.isBoss === true ? "Boss" : null

    return (
        <div className={`card card-${type}`}>
            <img className={`sprite sprite-${type}`} src={Sprite} alt="Sprite" />
            <div className="card-header">
                <h2 className="name">{entity.name}</h2>
                {type !== null ? <Label type={type} /> : null}
            </div>
            <div className="card-body">
                <p className="desc">{entity.description}</p>
                <NavLink className="link" to={`/${entityType}/${entity.id}`}><Button text="➡ Details" type="secondary" /></NavLink>
            </div>
        </div>
    )
}

export default Card