import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router"
import Header from "../components/Header"
import "./ShroomDetailsPage.css"
import Label from "../components/Label"

const ShroomDetailsPage = () => {
    const [shroom, setShroom] = useState({})
    const { id } = useParams()

    const Sprite = `${import.meta.env.VITE_API_URL}/${shroom.sprite}`
    const DescriptionSprite = `${import.meta.env.VITE_API_URL}/${shroom.description_sprite_front}`
    const DescriptionSpriteBack = `${import.meta.env.VITE_API_URL}/${shroom.description_sprite_back}`
    const ProjectileSprite = shroom.projectile_sprite ? `${import.meta.env.VITE_API_URL}/${shroom.projectile_sprite}` : null

    useEffect(() => {
        const getShroom = async () => {
            const shroom = await axios.get(`${import.meta.env.VITE_API_URL}/shrooms/${id}`)
            setShroom(shroom.data[0])
        }

        getShroom()
    }, [id])

    return (
        <div>
            <Header />
            <div className="details">
                <div className="details-card">
                    <h1 className="card-title">{shroom.name}</h1>
                    <img className="details-sprite" src={Sprite} alt="Sprite" />
                    <p className="card-desc">{shroom.description}</p>
                    <div className="card-infos">
                        <p><b>Type : </b><div className="label"><Label type={shroom.type} /></div></p>
                        <p><b>Prix Facile : </b>${shroom.easy_cost}</p>
                        <p><b>Prix Moyen : </b>${shroom.medium_cost}</p>
                        <p><b>Prix Difficile : </b>${shroom.hard_cost}</p>
                        <p><b>Attaque : </b>{shroom.min_attack_value ? `${shroom.min_attack_value} - ${shroom.max_attack_value}` : shroom.attack_value}</p>
                        <p><b>Portée : </b>{shroom.range}</p>
                        <p><b>Intervalle de tir : </b>{shroom.shoot_interval}</p>
                        <p><b>Projectile : </b></p>
                        {ProjectileSprite ? <img className="projectile" src={ProjectileSprite} alt="ProjectileSprite" /> : <p>Ce Shroom ne possède pas de projectile</p>}
                        {shroom.stun_time ? <p><b>Temps de stun : </b>{shroom.stun_time}</p> : null}
                        {shroom.aoe ? <p><b>Zone d'effet : </b>{shroom.aoe}</p> : null}
                        {shroom.max_hit ? <p><b>Nombre de cibles max : </b>{shroom.max_hit}</p> : null}
                        {shroom.projectile_speed ? <p><b>Vitesse de projectile : </b>{shroom.projectile_speed}</p> : null}
                        {shroom.resistance_modifier ? <p><b>Multiplicateur de bouclier : </b>{shroom.resistance_modifier}</p> : null}
                        {shroom.speed_modifier ? <p><b>Multiplicateur de vitesse : </b>{shroom.speed_modifier}</p> : null}
                    </div>
                </div>
                <div className="descriptifs">
                    <img className="description-sprite" src={DescriptionSprite} alt="Descriptif" />
                    <img className="description-sprite" src={DescriptionSpriteBack} alt="Upgrades" />
                </div>
            </div>
        </div>
    )
}

export default ShroomDetailsPage