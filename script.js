const board = document.querySelector(".board")
const blockheight = 50
const blockwidth = 50

const startbutton = document.querySelector(".start-btn")
const startmodel = document.querySelector(".startmodel")

const endbtn = document.querySelector(".end-btn")
const endmodel = document.querySelector(".endmodel")

let scoreElement = document.querySelector("#score")
let timeElement = document.querySelector("#time")
let highscoreElement = document.querySelector("#high-score")


const rows = Math.floor((board.clientHeight /blockheight))
const cols = Math.floor((board.clientWidth /blockwidth))

let intervalId = null

let score = 0
let highscore = localStorage.getItem("highscore") || 0
let time = '00-00'

highscoreElement.innerText = highscore

let food = {
x:Math.floor(Math.random()*rows) , y:Math.floor(Math.random()*cols)
}

blocks =[]
snake = [{ x:2 ,y:3}
    
// ,{ x:5 ,y:2},
// { x:4 ,y:2}
]


startbutton.addEventListener("click" ,()=>{
       startmodel.style.display = "none"
    intervalId = setInterval(()=>{
        render()
    },300)
})


function restartgame() {
    blocks [`${food.x}-${food.y}`].classList.remove('food')

// snake.forEach(element=>{    
// blocks[`${element.x}-${element.y}`].classList.remove('fill')
// })


scoreElement.innerText = 0 
time= '00-00'

endmodel.style.display = "none"

snake = [{ x:2 ,y:3}]

food = {
x:Math.floor(Math.random()*rows) , y:Math.floor(Math.random()*cols)
}

intervalId = setInterval(()=>{
    render()
},300)

}


endbtn.addEventListener("click" ,()=>{
    restartgame()
})



// for(let i=0; i < rows*cols;i++){
// }    

for(let row=0;row<rows; row++){
    for(let col =0; col<cols ;col++){
    const block = document.createElement('div');
    block.classList.add('block')
    board.appendChild(block)

    block.innerText = `${row}-${col}`
blocks[`${row}-${col}`] =block
}
}

function render(){    
    let head = null ;

    blocks[`${food.x}-${food.y}`].classList.add('food')

    if(direction === 'left'){
        head = { x: snake[0].x, y: snake[0].y-1 }
    }else if(direction ==='right'){
                head = { x: snake[0].x, y: snake[0].y+1 }
    }else if (direction === 'down'){
                        head = { x: snake[0].x+1 , y: snake[0].y }
    }else if (direction === 'up'){
                        head = { x: snake[0].x-1 , y: snake[0].y }
    }

    if(head.x<0 || head.x>=rows || head.y<0 || head.y>=cols){
        // alert("Game Over")
    clearInterval(intervalId)
       endmodel.style.display = "flex"
    }

if(head.x == food.x && head.y == food.y){
    blocks [`${food.x}-${food.y}`].classList.remove('food')
    food = {
    x:Math.floor(Math.random()*rows) , y:Math.floor(Math.random()*cols)
}

blocks[`${food.x}-${food.y}`].classList.add('food')

snake.unshift(head)

score = score + 1

scoreElement.innerText = score

if(score > highscore){
    highscore = score
    localStorage.setItem("highscore", highscore)
}

}

snake.forEach(element=>{    
blocks[`${element.x}-${element.y}`].classList.remove('fill')
})


snake.unshift(head)
snake.pop()

snake.forEach(element => {
blocks[`${element.x}-${element.y}`].classList.add('fill')

})
}

let direction = 'down' ;
intervalId = setInterval(()=>{

// render()
},300)


addEventListener("keydown",(e)=>{
    console.log(e.key);
    if(e.key =="ArrowUp"){
        direction = "up"
    }else if(e.key == "ArrowDown"){
        direction ="down"
    }else if(e.key == "ArrowRight"){
        direction = "right"
    }else if(e.key == "ArrowLeft"){
        direction ="left"
    }
})