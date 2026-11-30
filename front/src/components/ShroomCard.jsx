import Label from "./Label"
import "./ShroomCard.css"

const ShroomCard = ({ shroom }) => {
    const Sprite = `${import.meta.env.VITE_API_URL}/${shroom.sprite}`

    return (
        <div className="card">
            <img className="sprite" src={Sprite} alt="Sprite" />
            <div className="card-header">
                <h2 className="name">{shroom.name}</h2>
                <Label type={shroom.type} />
            </div>
            <p className="desc">{shroom.description}</p>
        </div>
    )
}

export default ShroomCard