namespace SpriteKind {
    export const Water = SpriteKind.create()
    export const Dark_Tree = SpriteKind.create()
    export const Village_Sighn = SpriteKind.create()
    export const Grass = SpriteKind.create()
    export const HitMark = SpriteKind.create()
    export const Info_Sign = SpriteKind.create()
}
namespace ConnectionKind {
    export const WarpPoint = ConnectionKind.create()
}
function Forrest_Warp_To () {
    color.startFadeFromCurrent(color.Black, 1000)
    timer.after(1500, function () {
        tiles.setCurrentTilemap(tilemap`Dark_Forrest`)
        Tilemap = "Forrest"
        tiles.placeOnRandomTile(mySprite, assets.tile`Dark Forest Warp_from`)
        spriteTiles()
    })
    timer.after(1500, function () {
        color.startFade(color.Black, color.originalPalette, 2000)
    })
}
sprites.onCreated(SpriteKind.Grass, function (sprite) {
    if (true) {
        sprite.setImage(assets.image`Errr`)
        GrassType = randint(1, 10)
        grid.snap(sprite)
        if (GrassType == 1) {
            sprite.setImage(assets.image`myImage1`)
        }
        if (GrassType == 2) {
            sprite.setImage(assets.image`Flower2`)
        }
        if (GrassType == 3) {
            sprite.setImage(assets.image`Flower1`)
        }
        if (GrassType > 3) {
            sprites.destroy(sprite)
        }
    }
})
function Forrest_warp_From () {
    color.startFadeFromCurrent(color.Black, 1000)
    timer.after(1500, function () {
        tiles.setCurrentTilemap(tilemap`Main World`)
        Tilemap = "MainWrld"
        tiles.placeOnRandomTile(mySprite, assets.tile`Dark Forest Warp_to`)
        spriteTiles()
    })
    timer.after(1500, function () {
        color.startFade(color.Black, color.originalPalette, 2000)
    })
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    assets.animation`Up`,
    100,
    true
    )
    Direction_X = 0
    Direction_Y = -15
})
browserEvents.H.onEvent(browserEvents.KeyEvent.Pressed, function () {
    story.showPlayerChoices("Yes", "No", "Warp to Tutorial?")
    if (story.checkLastAnswer("Yes")) {
        color.startFade(color.originalPalette, color.Black, 2000)
        timer.after(500, function () {
            Tilemap = "Tutorial"
            tiles.setCurrentTilemap(tilemap`Tutorial`)
            tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 12))
            spriteTiles()
        })
        color.startFade(color.Black, color.originalPalette, 2000)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`DeactiveWarpPoint`, function (sprite, location) {
    if (Tilemap == "Tutorial") {
        if (browserEvents.F.isPressed()) {
            tiles.setTileAt(location, assets.tile`ActiveWarpPoint`)
            WrpA = "Spawn"
        }
    }
})
browserEvents.Z.onEvent(browserEvents.KeyEvent.Pressed, function () {
    game.showLongText("Equipped item:" + Equipped_Item, DialogLayout.Top)
})
controller.down.onEvent(ControllerButtonEvent.Released, function () {
    timer.after(50, function () {
        if (!(controller.down.isPressed()) && !(controller.anyButton.isPressed())) {
            animation.stopAnimation(animation.AnimationTypes.ImageAnimation, mySprite)
        }
    })
})
sprites.onOverlap(SpriteKind.HitMark, SpriteKind.Info_Sign, function (sprite, otherSprite) {
    if (controller.A.isPressed()) {
    	
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    assets.animation`Left`,
    100,
    true
    )
    Direction_Y = 0
    Direction_X = -15
})
sprites.onCreated(SpriteKind.Water, function (sprite) {
    sprite.setImage(assets.image`Errr`)
    grid.snap(sprite)
    tiles.setWallAt(tiles.locationOfSprite(sprite), true)
    waterrand = randint(1, 4)
    if (waterrand == 1) {
        animation.runImageAnimation(
        sprite,
        assets.animation`Water_Anim2`,
        200,
        true
        )
    }
    if (waterrand == 2) {
        animation.runImageAnimation(
        sprite,
        assets.animation`Water_Anim2`,
        250,
        true
        )
    }
    if (waterrand == 3) {
        animation.runImageAnimation(
        sprite,
        assets.animation`Water_Anim2`,
        300,
        true
        )
    }
    if (waterrand == 4) {
        animation.runImageAnimation(
        sprite,
        assets.animation`Water_Anim2`,
        350,
        true
        )
    }
})
controller.right.onEvent(ControllerButtonEvent.Released, function () {
    timer.after(50, function () {
        if (!(controller.right.isPressed()) && !(controller.anyButton.isPressed())) {
            animation.stopAnimation(animation.AnimationTypes.ImageAnimation, mySprite)
        }
    })
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    timer.after(50, function () {
        if (!(controller.left.isPressed()) && !(controller.anyButton.isPressed())) {
            animation.stopAnimation(animation.AnimationTypes.ImageAnimation, mySprite)
        }
    })
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Village Warp to`, function (sprite, location) {
    if (controller.A.isPressed() == true) {
        Village_Warp_TO()
    }
})
sprites.onCreated(SpriteKind.Village_Sighn, function (sprite) {
    grid.snap(sprite)
    sprite.setImage(assets.image`myImage0`)
})
browserEvents.B.onEvent(browserEvents.KeyEvent.Pressed, function () {
    story.showPlayerChoices("Backpack", "Close")
    if (story.checkLastAnswer("Backpack")) {
        let Stone = 0
        let Wood = 0
        story.showPlayerChoices("Sword", "Axe", "Wood: " + Wood, "Stone: " + Stone)
        if (story.getLastAnswer() == "Sword" || story.getLastAnswer() == "Axe") {
            Equipped_Item = story.getLastAnswer()
        }
    }
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    assets.animation`Right`,
    100,
    true
    )
    Direction_Y = 0
    Direction_X = 15
})
function Village_Warp_From () {
    color.startFadeFromCurrent(color.Black, 1000)
    timer.after(1500, function () {
        tiles.setCurrentTilemap(tilemap`Main World`)
        Tilemap = "MainWrld"
        tiles.placeOnRandomTile(mySprite, assets.tile`Village Warp to`)
        spriteTiles()
    })
    timer.after(1500, function () {
        color.startFade(color.Black, color.originalPalette, 2000)
    })
}
browserEvents.R.onEvent(browserEvents.KeyEvent.Pressed, function () {
    story.showPlayerChoices(WrpA, WrpB, WrpC)
    if (story.checkLastAnswer("Spawn")) {
        Tutorial_Fin()
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Dark Forest Warp_from`, function (sprite, location) {
    if (controller.A.isPressed() == true) {
        Forrest_warp_From()
    }
})
controller.up.onEvent(ControllerButtonEvent.Released, function () {
    timer.after(50, function () {
        if (!(controller.up.isPressed()) && !(controller.anyButton.isPressed())) {
            animation.stopAnimation(animation.AnimationTypes.ImageAnimation, mySprite)
        }
    })
})
function Village_Warp_TO () {
    color.startFadeFromCurrent(color.Black, 1000)
    timer.after(1500, function () {
        tiles.setCurrentTilemap(tilemap`Village`)
        Tilemap = "Village"
        tiles.placeOnRandomTile(mySprite, assets.tile`Village Warp from`)
        spriteTiles()
    })
    timer.after(1500, function () {
        color.startFade(color.Black, color.originalPalette, 2000)
    })
}
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    assets.animation`Down`,
    100,
    true
    )
    Direction_X = 0
    Direction_Y = 15
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Dark Forest Warp_to`, function (sprite, location) {
    if (controller.A.isPressed() == true) {
        Forrest_Warp_To()
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Village Warp from`, function (sprite, location) {
    if (controller.A.isPressed() == true) {
        Village_Warp_From()
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Village Sign Spawn`, function (sprite, location) {
    if (controller.A.isPressed() == true) {
        game.showLongText("Village ahead", DialogLayout.Bottom)
    }
})
scene.onOverlapTile(SpriteKind.HitMark, assets.tile`DeactiveWarpPoint`, function (sprite, location) {
    if (Tilemap == "Tutorial") {
        if (browserEvents.F.isPressed()) {
            tiles.setTileAt(location, assets.tile`ActiveWarpPoint`)
            WrpA = "Spawn"
        }
    }
})
function spriteTiles () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Water)
    sprites.destroyAllSpritesOfKind(SpriteKind.Dark_Tree)
    sprites.destroyAllSpritesOfKind(SpriteKind.Village_Sighn)
    sprites.destroyAllSpritesOfKind(SpriteKind.Grass)
    sprites.destroyAllSpritesOfKind(SpriteKind.Info_Sign)
    tiles.createSpritesOnTiles(assets.tile`water`, SpriteKind.Water)
    tiles.createSpritesOnTiles(assets.tile`Dark_Tree_Grass`, SpriteKind.Dark_Tree)
    tiles.createSpritesOnTiles(assets.tile`Village Sign Spawn`, SpriteKind.Village_Sighn)
    tiles.createSpritesOnTiles(sprites.castle.tileDarkGrass1, SpriteKind.Grass)
    tiles.createSpritesOnTiles(assets.tile`Info sign`, SpriteKind.Info_Sign)
}
function Tutorial_Fin () {
    color.startFadeFromCurrent(color.Black, 1000)
    timer.after(1500, function () {
        tiles.setCurrentTilemap(tilemap`Main World`)
        tiles.placeOnRandomTile(mySprite, assets.tile`ActiveWarpPoint`)
        spriteTiles()
        Tilemap = "Spawn"
    })
    timer.after(1500, function () {
        color.startFade(color.Black, color.originalPalette, 2000)
    })
}
sprites.onCreated(SpriteKind.Dark_Tree, function (sprite) {
    grid.snap(sprite)
    tiles.setWallAt(tiles.locationOfSprite(sprite), true)
    Dark_forest_Tree_Rand = randint(0, 1)
    if (Dark_forest_Tree_Rand == 0) {
        sprite.setImage(assets.image`forestTree3`)
    }
    if (Dark_forest_Tree_Rand == 1) {
        sprite.setImage(assets.image`forestTree2`)
    }
    sprite.z = randint(2, 5)
})
sprites.onCreated(SpriteKind.Info_Sign, function (sprite) {
    sprite.setImage(assets.image`myImage3`)
    tiles.setWallAt(tiles.locationOfSprite(sprite), true)
})
let Dark_forest_Tree_Rand = 0
let waterrand = 0
let GrassType = 0
let WrpA = ""
let WrpB = ""
let WrpC = ""
let Direction_Y = 0
let Direction_X = 0
let Equipped_Item = ""
let Tilemap = ""
let mySprite: Sprite = null
mySprite = sprites.create(assets.image`Player`, SpriteKind.Player)
let HitMark2 = sprites.create(assets.image`HItmarker`, SpriteKind.HitMark)
scene.setBackgroundColor(10)
scene.cameraFollowSprite(mySprite)
controller.moveSprite(mySprite)
tiles.setCurrentTilemap(tilemap`Tutorial`)
Tilemap = "Tutorial"
mySprite.z = 1
HitMark2.z = 1500
HitMark2.setFlag(SpriteFlag.GhostThroughWalls, true)
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 12))
spriteTiles()
Equipped_Item = "None"
Direction_X = 0
Direction_Y = 15
WrpC = "Not Unlocked"
WrpB = "Not Unlocked"
WrpA = "Not Unlocked"
game.onUpdateInterval(5, function () {
    HitMark2.setPosition(Math.floor(mySprite.x) + Direction_X, Math.floor(mySprite.y) + Direction_Y)
})
game.onUpdateInterval(250, function () {
    if (story.isMenuOpen()) {
        controller.moveSprite(mySprite, 0, 0)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, mySprite)
    } else {
        controller.moveSprite(mySprite)
    }
})
