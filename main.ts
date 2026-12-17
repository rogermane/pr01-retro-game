tiles.setCurrentTilemap(tilemap`nivel`)
let personaje = sprites.create(img`
    . . . . . . f f f f . . . . . . 
    . . . . f f f 2 2 f f f . . . . 
    . . . f f f 2 2 2 2 f f f . . . 
    . . f f f e e e e e e f f f . . 
    . . f f e 2 2 2 2 2 2 e e f . . 
    . . f e 2 f f f f f f 2 e f . . 
    . . f f f f e e e e f f f f . . 
    . f f e f b f 4 4 f b f e f f . 
    . f e e 4 1 f d d f 1 4 e e f . 
    . . f e e d d d d d d e e f . . 
    . . . f e e 4 4 4 4 e e f . . . 
    . . e 4 f 2 2 2 2 2 2 f 4 e . . 
    . . 4 d f 2 2 2 2 2 2 f d 4 . . 
    . . 4 4 f 4 4 5 5 4 4 f 4 4 . . 
    . . . . . f f f f f f . . . . . 
    . . . . . f f . . f f . . . . . 
    `, SpriteKind.Player)
scene.cameraFollowSprite(personaje)
tiles.placeOnTile(personaje, tiles.getTileLocation(23, 23))
forever(function () {
    if (controller.left.isPressed()) {
        personaje.setVelocity(-50, 0)
    } else if (controller.right.isPressed()) {
        personaje.setVelocity(50, 0)
    } else if (controller.up.isPressed()) {
        personaje.setVelocity(0, -50)
    } else if (controller.down.isPressed()) {
        personaje.setVelocity(0, 50)
    } else {
        personaje.setVelocity(0, 0)
    }
})
