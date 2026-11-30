export const shrooms = [
    {
        name: "Classic Shroom",
        type: "Physique",
        sprite: "images/towers/classic_shroom1.png",
        projectile_sprite: "images/towers/projectiles/cshroom_projectile.png",
        description: "Le Classic Shroom est le champignon de base de ShroomTD, simpliste, mais efficace ! À l'aide des ses projectiles rouges à points blancs ainsi que de sa bouche ultra extensible, il déraille les ennemis un à un sans aucun scrupule.",
        description_sprite_front: "images/towers/descriptifs/classic_shroom.png",
        description_sprite_back: "images/towers/descriptifs/classic_shroom_back.png"
    },
    {
        name: "Stun Shroom",
        type: "Magique",
        sprite: "images/towers/stun_shroom.png",
        description: "Le Stun Shroom est un vicieux dans l'âme, il hypnotise ses adversaires à l'aide de ses trois yeux ensorcelants. Ses ennemis, complètement accablés se retrouvent dans l'impossibilité de se mouvoir. Un vrai traquenard !",
        description_sprite_front: "images/towers/descriptifs/stun_shroom.png",
        description_sprite_front: "images/towers/descriptifs/stun_shroom_back.png"
    },
    {
        name: "Sniper Shroom",
        type: "Physique",
        sprite: "images/towers/sniper_shroom.png",
        projectile_sprite: "images/towers/projectiles/snshroom_projectile.png",
        description: "Le Sniper Shroom est doté d'un acuité visuelle hors de commun, équipé de son Dragunov SVD, il enchaîne les headshots collatéraux avec une aise sans égale.",
        description_sprite_front: "images/towers/descriptifs/sniper_shroom.png",
        description_sprite_back: "images/towers/descriptifs/sniper_shroom_back.png"
    },
]


export const enemies = [
    {
        name: "Blue Slime",
        sprite: "images/enemies/blue_slime.png",
        description: "Le Blue Slime est le slime de base de ShroomTD, avec son allure bleue et visqueuse, il fait peur à tout les débutants... Il est en revanche bien plus faible qu'il n'en à l'air.",
        description_sprite: "images/enemies/descriptifs/blue_slime.png",
        isBoss: false
    },
    {
        name: "Green Slime",
        sprite: "images/enemies/green_slime.png",
        description: "Le Green Slime, grâce à sa visquosité plus épaisse est doté d'une résistance accrue, bien qu'il est en bas de l'échelle des slimes, il sera plus difficile d'en venir à bout",
        description_sprite: "images/enemies/descriptifs/green_slime.png",
        isBoss: false
    }
]