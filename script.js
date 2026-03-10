let xp = 0
let level = 0
const MAX = 5

const checks=document.querySelectorAll(".check")
const xpfill=document.getElementById("xpfill")
const xptext=document.getElementById("xptext")
const levelText=document.getElementById("level")
const rankText=document.getElementById("rank")
const lvlfill=document.getElementById("lvlfill")

const today=new Date().toDateString()
const lastDate=localStorage.getItem("lastDate")

let graphScore=JSON.parse(localStorage.getItem("quests"))||[0,0,0,0,0]

if(lastDate!==today){

const incomplete=graphScore.filter(q=>q<MAX).length

if(incomplete>0){

xp-=10
if(xp<0)xp=0

}

graphScore=[0,0,0,0,0]

localStorage.setItem("lastDate",today)
localStorage.setItem("quests",JSON.stringify(graphScore))

}

const ctx=document.getElementById("graph").getContext("2d")

const chart=new Chart(ctx,{

type:"radar",

data:{
labels:["Q1","Q2","Q3","Q4","Q5"],
datasets:[{
data:graphScore,
backgroundColor:"rgba(79,211,255,0.25)",
borderColor:"#4fd3ff",
borderWidth:3
}]
},

options:{
plugins:{legend:{display:false}},
scales:{r:{beginAtZero:true,max:MAX}}
}

})

function getRank(){

if(level<=5)return"E"
if(level<=15)return"D"
if(level<=30)return"C"
if(level<=50)return"B"
if(level<=75)return"A"
return"S"

}

function updateXP(){

xpfill.style.width=xp+"%"
lvlfill.style.width=xp+"%"
xptext.innerText=xp+" / 100 XP"
levelText.innerText=level
rankText.innerText="("+getRank()+" Rank)"

}

checks.forEach((check,index)=>{

if(graphScore[index]===MAX)check.checked=true

check.addEventListener("change",()=>{

if(check.checked){

xp+=20
graphScore[index]=MAX

}else{

graphScore[index]=0

}

if(xp>=100){

level++
if(level>100)level=100

xp=0

const flash=document.getElementById("levelFlash")

flash.style.opacity="0.8"

setTimeout(()=>{flash.style.opacity=0},400)

}

localStorage.setItem("quests",JSON.stringify(graphScore))

chart.data.datasets[0].data=graphScore
chart.update()

updateXP()

})

})

updateXP()