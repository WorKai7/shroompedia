import "./Label.css"
import Physical from "../assets/physical.png"
import Magical from "../assets/magical.png"
import Random from "../assets/random.png"
import Boss from "../assets/boss.png"

const Label = ({ type }) => {
    const className = `label ${type}`
    const icon = type === "Physique" ? Physical : type === "Magique" ? Magical : type === "Random" ? Random : Boss

    return (
        <div className={className}>
            <img className="icon" src={icon} alt="Icon" />
            <p>{type}</p>
        </div>
    )
}

export default Label