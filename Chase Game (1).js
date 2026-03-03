/*
First time? Check out the tutorial game:
https://sprig.hackclub.com/gallery/getting_started

@title: Chase Game
@author: 
@tags: []
@addedOn: 2025-00-00
*/

const player = "p"
const enemy = "e" 
const wall = "w" 
const floor = "f" 
let gameOver = false
 
setLegend(
  [ player, bitmap`
3333333333333333
3333333333333333
3333L333333L3333
33333L3333L33333
3333344444433333
3333444444443333
3333442222443333
3333442002443333
3344442002444433
3433444444443343
3333444444443333
3333444444443333
3333344444433333
3333334334333333
3333334334333333
3333344334433333`],
  [ enemy, bitmap`
333333333H333333
333333H333H33333
3333333H3HHHH333
33333333HHH00H33
33333333HHHHHH33
3333333HHHHHHH33
3333333HHHH33333
333333HHHHH33333
333333HHHHHHHH33
333333HHHHH33333
333333HHHHH33333
33333HHHHHH33333
3333HHHHHHH33333
HHHHHHHHHHH33333
HHHHHHHHHH333333
3HHHHHHHHH333333`],
  [ wall, bitmap`
3331333333313333
3333133333133333
3333377777333333
3333307770333333
3333372227333333
3333372227333733
7733337773337733
7H3777777777H733
7777777777777333
337H7777777H3333
3337777777733333
3337777777733333
3337777777733333
3337777777733333
3737777777737333
3777733337777333`],
  [ floor,bitmap`
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333
3333333333333333`])

setSolids([player, wall,enemy ])
let level = map
  map`
ffffffff
fffff.ff
ffff....
e...p...
w.......`

setMap( map`
fffffffff
fffffffff
ffwffffff
fffffffff
efffpffff
fffffffff
fffffffff`)
setPushables({
  [ player ]: []
})
onInput("w",() => getFirst(player) .y -=1)
onInput("s",() => getFirst(player) .y +=1)  
onInput("a", () => getFirst(player) .x -=1)  
onInput("d", () => getFirst(player) .x +=1)    


function chase() {
  if (gameOver) return
  
  let p = getFirst(player)
  let e = getFirst(enemy)
  if (!p || !e) return 
  if (Math.abs(e.x - p.x) + Math.abs(e.y - p.y) ===1) {
    gameOver = true
    clearText()
    addText("GAME OVER", {x: 4, y: 6, color: 3})
    return
  }
  if (e.x < p.x) e.x += 1     
  else if (e.x > p.x) e.x -= 1
  else if (e.y < p.y) e.y += 1
  else if (e.y > p.y) e.y -= 1
}

setInterval(chase,500)
    let score = 0 
addText(`Score: ${score} `, {x:0, y:0, color:3})

  
setInterval(() => {
  if(!gameOver) {
  score += 1
  clearText()
  addText (`Score: ${score}`, { x: 0, y:0, color:3 })
  } 
}, 1000) 

afterInput(() => { 
  if (tilesWith(player,enemy).length > 0 ) {
    clearText()
    addText("GAME OVER", { x:4, y:6, color: 3 }) 
  }
})