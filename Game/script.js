Number.prototype.clamp = function(min, max) {
  return this < min ? min : (this > max ? max : this);
};

var canvas = getElementByld("canvas")
var ctx = canvas.getContext("2d")
var width = window.innerWidth
var height = window.innerWidth

var player = {
    color: "red"
    velX: width / 4,
    velY: height - 50,
    width: 10,
    height: 10,
    speed: 5,
    velX: 16,
    velY: 0,
    jumping: false
}

var keys = [];
var friction = 0;
var gravity = 0.5;

canvas.width = width;
canvas.height = height;

(function update(){
    //right arrow
    if(keys[39]||keys[68]{
        if (player.velX < player.speed) {
            player.velX++;
        }
    }
    //left arrow
    if(keys[37]||keys[65]{
        if (player.velX > -player.speed) {
            player.velX--;
        }
    }
    //jump arrow
    if (keys[38])||keys[87]{
        player.velY = -player.speed * 3
    }
    //physics
    player.velX *= friction;
    player.velY += gravity;
   
    player.x += player.velX;
    player.y += player.velY;
    //boundaries
    player.x = player.x.clamp(0, width - player.width);
    player.y = player.y.clamp(-50, height - 50);
    //readyjump
    if (player.y >= height - 50) {
     player.jumping = false;
    }
    //loadsinplayer
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);


    setTimeout (update, 1000 / 60)
}());

document.onkeydown = document.onkeyup = function(e) {
  keys[e.keyCode] = e.type === "keydown";
};