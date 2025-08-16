let btn1 = document.querySelector("#btn1")
let btn2 = document.querySelector("#btn2")
let btn3 = document.querySelector("#btn3")
let btn4 = document.querySelector("#btn4")
let btn5 = document.querySelector("#btn5")
let btn6 = document.querySelector("#btn6")
let btn7 = document.querySelector("#btn7")
let btn8 = document.querySelector("#btn8")
let btn9 = document.querySelector("#btn9")
let btn0 = document.querySelector("#btn0")
let btn00 = document.querySelector("#btn00")
let del = document.querySelector("#del")
let add = document.querySelector("#add")
let sub = document.querySelector("#sub")
let mul = document.querySelector("#mul")
let divide = document.querySelector("#divide")
let equal = document.querySelector("#equal")
let main = document.querySelector(".main")
let clear = document.querySelector("#clear")
let decimal = document.querySelector("#decimal")
let mod = document.querySelector("#mod")

let s = ""

btn1.addEventListener("click", () => {
    s = s + '1'
    main.innerHTML = s
})
btn2.addEventListener("click", () => {
    s = s+'2'
    main.innerHTML = s
})
btn3.addEventListener("click", () => {
    s = s+'3'
    main.innerHTML = s
})
btn4.addEventListener("click", () => {
    s = s+'4'
    main.innerHTML = s
})
btn5.addEventListener("click", () => {
    s = s+'5'
    main.innerHTML = s
})
btn6.addEventListener("click", () => {
    s = s+'6'
    main.innerHTML = s
})
btn7.addEventListener("click", () => {
    s = s+'7'
    main.innerHTML = s
})
btn8.addEventListener("click", () => {
    s = s+'8'
    main.innerHTML = s
})
btn9.addEventListener("click", () => {
    s = s+'9'
    main.innerHTML = s
})
btn0.addEventListener("click", () => {
    s = s+'0'
    main.innerHTML = s
})
btn00.addEventListener("click", () => {
    s = s+'00'
    main.innerHTML = s
})
del.addEventListener("click", () => {
    s = s.slice(0,-1)
    main.innerHTML = s
})
clear.addEventListener("click", () => {
    s = ""
    main.innerHTML = s
})
add.addEventListener("click", () => {
    s = s+'+'
    main.innerHTML = s
})
sub.addEventListener("click", () => {
    s = s+'-'
    main.innerHTML = s
})
mul.addEventListener("click", () => {
    s = s+'*'
    main.innerHTML = s
})
decimal.addEventListener("click", () => {
    s = s+'.'
    main.innerHTML = s
})
divide.addEventListener("click", () => {
    s = s+'/'
    main.innerHTML = s
})
mod.addEventListener("click", () => {
    s = s+'%'
    main.innerHTML = s
})
equal.addEventListener("click", () => {
    ans = eval(s)
    main.innerHTML = "ans = " + ans
    s = ""
})
