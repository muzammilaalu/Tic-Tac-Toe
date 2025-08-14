let boxes = document.querySelectorAll('.box')
let resetBtn = document.querySelector('#reset-btn')
let newGameBtn = document.querySelector('#new-btn')
let msgContainer = document.querySelector('.msg-container')
let msg = document.querySelector('#msg')

let turnO = true

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame = () => {
    turnO = true
    enableBox()
    msgContainer.classList.add('hide')
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("Button Was Clicked !")
        if(turnO){
            box.style.color = "blue"
            box.innerText = "O"
            turnO = false
        }else{
            box.style.color = "red"
            box.innerText = "X"
            turnO = true
        }
        box.disabled = true

        checkWinner();
    })
})

const disableBox = () => {
    for(let box of boxes){
        box.disabled = true
    }
}

const enableBox = () => {
    for(let box of boxes){
        box.disabled = false
        box.innerText = ""
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulations Winner ${winner}`
    msgContainer.classList.remove("hide")
    disableBox()
}

const checkWinner = () => {
    for(let pattern of winPatterns){
        let posVal = boxes[pattern[0]].innerText
        let posVal2 = boxes[pattern[1]].innerText
        let posVal3 = boxes[pattern[2]].innerText
        if(posVal != "" && posVal2 != "" && posVal3 != ""){
            if(posVal === posVal2 && posVal2 === posVal3){
             showWinner(posVal2)
            }
        }

    }
}
newGameBtn.addEventListener('click', resetGame)
resetBtn.addEventListener('click', resetGame)