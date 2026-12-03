controller.up.onEvent(ControllerButtonEvent.Pressed, function on_up_pressed() {
    my_hero.vx = 0
    my_hero.vy = 0 - SPEED
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function on_left_pressed() {
    my_hero.vx = 0 - SPEED
    my_hero.vy = 0
})
function enemy2_intercept() {
    let target_x: number;
    let target_y: number;
    let dx: number;
    let dy: number;
    let distance: number;
    
    //  Працюємо лише тоді, коли другий ворог вже з'явився (після 25 балів)
    if (enemy2 != null) {
        target_x = my_hero.x
        target_y = my_hero.y
        //  Визначаємо, куди рухається герой, і зміщуємо ціль на 1 блок (16 пікселів) вперед
        if (my_hero.vx > 0) {
            target_x += 16
        } else if (my_hero.vx < 0) {
            target_x += 0 - 16
        }
        
        if (my_hero.vy > 0) {
            target_y += 16
        } else if (my_hero.vy < 0) {
            target_y += 0 - 16
        }
        
        //  Розраховуємо вектор руху від enemy2 до точки перед гравцем
        dx = target_x - enemy2.x
        dy = target_y - enemy2.y
        distance = Math.sqrt(dx * dx + dy * dy)
        SPEED = 60
        //  Швидкість другого ворога
        if (distance > 1) {
            enemy2.vx = dx / distance * SPEED
            enemy2.vy = dy / distance * SPEED
        } else {
            enemy2.vx = 0
            enemy2.vy = 0
        }
        
    }
    
}

function wrap_around() {
    //  Для карти 10x8 тайлів (160x120 пікселів) з урахуванням ширини героя
    if (my_hero.x >= 152) {
        my_hero.x = 9
    } else if (my_hero.x <= 8) {
        my_hero.x = 151
    }
    
    if (my_hero.y >= 112) {
        my_hero.y = 9
    } else if (my_hero.y <= 8) {
        my_hero.y = 111
    }
    
}

controller.right.onEvent(ControllerButtonEvent.Pressed, function on_right_pressed() {
    my_hero.vx = SPEED
    my_hero.vy = 0
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function on_down_pressed() {
    my_hero.vx = 0
    my_hero.vy = SPEED
})
//  Перевірка перетину спрайта типу Player та спрайта типу Enemy
//  Перезапускає гру спочатку
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function on_on_overlap(sprite: Sprite, otherSprite: Sprite) {
    game.reset()
})
let enemy2 : Sprite = null
let SPEED = 0
let my_hero : Sprite = null
my_hero = sprites.create(img`
        . . . . . . 2 2 2 2 . . . . . .
        . . . . 2 2 3 3 3 3 2 e . . . .
        . . . 2 3 d 1 1 d d 3 2 e . . .
        . . 2 3 1 d 3 3 3 d d 3 e . . .
        . 2 3 1 3 3 3 3 3 d 1 3 b e . .
        . 2 1 d 3 3 3 3 d 3 3 1 3 b b .
        2 3 1 d 3 3 1 1 3 3 3 1 3 4 b b
        2 d 3 3 d 1 3 1 3 3 3 1 3 4 4 b
        2 d 3 3 3 1 3 1 3 3 3 1 b 4 4 e
        2 d 3 3 3 1 1 3 3 3 3 1 b 4 4 e
        e d 3 3 3 3 d 3 3 3 d d b 4 4 e
        e d d 3 3 3 d 3 3 3 1 3 b 4 b e
        e 3 d 3 3 1 d d 3 d 1 b b e e .
        . e 3 1 1 d d 1 1 1 b b e e e .
        . . e 3 3 3 3 3 3 b e e e e . .
        . . . e e e e e e e e e e . . .
        `, SpriteKind.Player)
my_hero.setStayInScreen(false)
SPEED = 60
let enemy = sprites.create(img`
        . . . . f f f f . . . . .
        . . f f f f f f f f . . .
        . f f f f f f c f f f . .
        f f f f f f c c f f f c .
        f f f c f f f f f f f c .
        c c c f f f e e f f c c 1
        f f f f f e e f f c c f .
        f f f b f e e f b f f f .
        . f 4 1 f 4 4 f 1 4 f . .
        . f e 2 1 2 2 1 2 e f . .
        . f f f 2 6 2 2 f f f . .
        f e f b 6 2 2 2 b f e f .
        e 4 f b b 6 b b b f 4 e .
        e e f b b b b b b f e e .
        . . . f f f f f f . . . .
        . . . f f . . f f . . . .
        `, SpriteKind.Enemy)
enemy.x = 10
enemy.y = 10
//  2. Наказуємо йому стежити та рухатися за my_hero зі швидкістю 40
enemy.follow(my_hero, 30)
//  Починає переслідувати гравця зі швидкістю 60
//  Перевірка на перемогу
if (info.score() >= 100) {
    game.gameOver(true)
}

//  Запускаємо перевірку постійно під час гри
game.onUpdate(function on_on_update() {
    //  Перехід з правого боку на лівий
    if (my_hero.x > 160) {
        my_hero.x = 0
    } else if (my_hero.x < 0) {
        //  Перехід з лівого боку на правий
        my_hero.x = 160
    }
    
    //  Перехід знизу нагору
    if (my_hero.y > 120) {
        my_hero.y = 0
    } else if (my_hero.y < 0) {
        //  Перехід зверху вниз
        my_hero.y = 120
    }
    
})
game.onUpdateInterval(1000, function on_update_interval() {
    
    info.changeScoreBy(1)
    //  Створюємо другого ворога, коли рахунок досягає 25
    if (info.score() == 25 && enemy2 == null) {
        enemy2 = sprites.create(img`
                . . . . f f f f . . . . . . .
                . . . f f f f f f f f . . . .
                . . f f f f f f c f f f . . .
                . f f f f f f c c f f f c . .
                . f f f c f f f f f f f c . .
                . c c c f f f e e f f c c 1 .
                . f f f f f e e f f c c f . .
                . f f f b f e e f b f f f . .
                . . f 4 1 f 4 4 f 1 4 f . . .
                . . . f e 2 1 2 2 1 2 e f . .
                . . . f f f 2 6 2 2 f f f . .
                . . f e f b 6 2 2 2 b f e f .
                . e 4 f b b 6 b b b f 4 e . .
                . e e f b b b b b b f e e . .
                . . . . f f f f f f . . . . .
                . . . . . f f . . f f . . . .
                `, SpriteKind.Enemy)
        enemy2.x = 150
        enemy2.follow(my_hero, 65)
        //  З'являється в іншому кутку (правому верхньому)
        enemy2.y = 10
    }
    
})
