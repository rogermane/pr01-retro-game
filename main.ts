let nivel = 0
let textSprite = textsprite.create("Nivel: " + nivel)
textSprite.setBorder(1, 1)
textSprite.setPosition(30, 10)
let myMenu = miniMenu.createMenu(
miniMenu.createMenuItem("abc"),
miniMenu.createMenuItem("abc"),
miniMenu.createMenuItem("abc")
)
forever(function () {
    textSprite.setText("Nivel: " + nivel)
    nivel = nivel + 1
    pause(5000)
})
