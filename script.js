let stage = 0
let name = ""
let courses = 0
let current = 0
let total = 0
let countedCourses = 0
let failedCourses = 0


/* Grade conversion */

function gradeToPoint(grade){

grade = grade.toUpperCase()

const table = {
"A+":4.0,
"A":4.0,
"A-":3.7,
"B+":3.3,
"B":3.0,
"B-":2.7,
"C+":2.3,
"C":2.0,
"D":1.0,
"F":0
}

if(!isNaN(grade)){
let num = parseFloat(grade)

if(num > 4 || num < 0){
return "invalid"
}

return num
}

return table[grade]

}


/* Chat UI */

function addBot(text){
let chat=document.getElementById("chatbox")
chat.innerHTML+=`<div class="bot">${text}</div>`
chat.scrollTop=chat.scrollHeight
}

function addUser(text){
let chat=document.getElementById("chatbox")
chat.innerHTML+=`<div class="user">${text}</div>`
chat.scrollTop=chat.scrollHeight
}


/* Main chat logic */

function sendMessage(){

let input=document.getElementById("userInput")
let msg=input.value.trim()

if(msg=="") return

input.value=""

addUser(msg)

let lower = msg.toLowerCase()


/* Greeting restart */

let greetings = ["hi","hello","hey"]

for(let g of greetings){
if(lower === g){
stage = 0
addBot("Hello. How is your day going?")
return
}
}


/* Goodbye detection */

let byeWords = [
"bye","goodbye","farewell","peace out","see you","later","see you later"
]

for(let word of byeWords){
if(lower.includes(word)){
addBot("It was really nice talking to you. I hope we can chat again soon. Have a nice day.")
stage = 0
return
}
}


/* Stage 0 : Mood detection */

if(stage==0){

let positiveWords = [
"good","great","fine","nice","amazing","awesome","fantastic","wonderful","perfect",
"excellent","lovely","pretty good","not bad","doing well","doing good","feeling good",
"feeling great","feeling amazing","having a good day","having a great day",
"having a wonderful day","my day is going well","my day is going great",
"i am happy","i feel happy","today is great","today is amazing","things are going well"
]

let negativeWords = [
"bad","terrible","awful","horrible","sad","tired","stressed","depressed","angry",
"frustrated","worried","exhausted","sick","not good","not great","not well",
"not feeling well","having a bad day","having a terrible day","having a rough day",
"my day is bad","my day is terrible","feeling down","feeling sad","things are not going well",
"today is bad","today is stressful","i feel awful","i feel terrible"
]

let neutralWords = [
"okay","ok","alright","doing okay","doing alright","it's okay","it's fine",
"just normal","nothing special","average day","so far so good","could be better","getting by"
]

let moodDetected = false


for(let word of positiveWords){
if(lower.includes(word)){
addBot("I'm glad to hear that. I hope the rest of your day goes well.")
moodDetected = true
break
}
}

if(!moodDetected){
for(let word of negativeWords){
if(lower.includes(word)){
addBot("I'm sorry to hear that. I hope things improve for you soon.")
moodDetected = true
break
}
}
}

if(!moodDetected){
for(let word of neutralWords){
if(lower.includes(word)){
addBot("Thank you for sharing. I hope the rest of your day goes smoothly.")
moodDetected = true
break
}
}
}

if(!moodDetected){
addBot("Thank you for sharing. I hope the rest of your day goes well.")
}

setTimeout(()=>{
addBot("May I know your name?")
stage=1
},500)

}


/* Stage 1 : Name */

else if(stage==1){

name = msg

addBot("Nice to meet you " + name + ".")

addBot("I can help you with computer science questions or calculate your CGPA.")

addBot("If you want to calculate CGPA, type CGPA.")

stage=2

}


/* Stage 2 */

else if(stage==2){

if(lower.includes("cgpa")){
addBot("How many courses did you take this semester?")
stage=3
}else{
answerCSE(lower)
}

}


/* Stage 3 */

else if(stage==3){

courses=parseInt(msg)

current=0
total=0
countedCourses=0
failedCourses=0

addBot("Enter grade for course 1")

stage=4

}


/* Stage 4 */

else if(stage==4){

let point = gradeToPoint(msg)

if(point === undefined || point === "invalid"){
addBot("This does not match the grading system. CGPA is calculated on a scale of four. Please provide a valid grade.")
return
}

current++

if(point==0){
failedCourses++
}else{
total += point
countedCourses++
}

if(current < courses){
addBot("Enter grade for course " + (current+1))
}else{

let cgpa = countedCourses>0 ? (total/countedCourses).toFixed(2) : 0

addBot("Your CGPA is " + cgpa)

if(failedCourses>0){
addBot("You have failed in " + failedCourses + " course. You may need to retake it next semester.")
}

stage=2
}

}

}


/* Computer science answers */

function answerCSE(q){

let purposeKeywords = [
"what can you do","what can you answer","what questions",
"what kind","what type","help me with","your purpose",
"what are you made for","how can you help"
]

let exampleKeywords = [
"example","examples","sample","show me","give me",
"suggest","what should i ask","some questions"
]

for(let word of purposeKeywords){
if(q.includes(word)){
addBot("I can answer basic computer science questions.")
addBot("If you want, I can also provide some sample questions.")
return
}
}

for(let word of exampleKeywords){
if(q.includes(word)){
addBot("Here are some example questions you can ask.")
addBot("What is programming?")
addBot("What is an algorithm?")
addBot("What is a data structure?")
addBot("What is the full form of CSE?")
return
}
}

if(q.includes("programming")){
addBot("Programming is the process of writing instructions that computers execute using languages such as C, C++, Python or Java.")
}

else if(q.includes("algorithm")){
addBot("An algorithm is a step by step method used to solve a problem.")
}

else if(q.includes("data structure")){
addBot("A data structure is a way to organize and store data efficiently.")
}

else if(q.includes("full form of cse")){
addBot("CSE stands for Computer Science and Engineering.")
}

else{
addBot("I can answer basic computer science questions or calculate CGPA.")
}

}


/* Start message */

window.onload = ()=>{

setTimeout(()=>{
addBot("Hello. How is your day going?")
},600)

}


/* Enter key send */

document.getElementById("userInput").addEventListener("keypress",function(e){
if(e.key === "Enter"){
sendMessage()
}
})