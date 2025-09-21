


let seconds=0
let minutes=0
let hours=0


let time=document.getElementById("time")
let start=document.querySelector(".start")
let stop=document.querySelector(".stop")
let reset=document.querySelector(".reset")


function stopwatch(){
    let s,m,h=0
    seconds++
    if(seconds==60){
        seconds=0
        minutes++
        if(minutes==60){
            minutes=0
            hours++
        }
    }
    
    h=hours<10?`0${hours}`:hours
    m=minutes<10?`0${minutes}`:minutes
    s=seconds<10?`0${seconds}`:seconds
    time.innerHTML=`${h}:${m}:${s}`
}

let timer=null

start.onclick=function(){
    if(timer!=null){
        clearInterval(timer)
    }
    timer=setInterval(stopwatch,1000)
}


stop.onclick=function(){
    clearInterval(timer)
}

reset.onclick=function(){
    clearInterval(timer)
    time.innerHTML=`00:00:00`
    seconds=0
    minutes=0
    hours=0
}


