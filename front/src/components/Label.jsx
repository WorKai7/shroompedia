import "./Label.css"
import Physical from "../assets/physical.png"
import Magical from "../assets/magical.png"

const Label = ({ type }) => {
    const className = `label ${type}`
    const icon = type === "Physique" ? Physical : Magical

    return (
        <div className={className}>
            <img className="icon" src={icon} alt="Icon" />
            <p>{type}</p>
        </div>
    )
}

export default Label