/* ================= QUESTIONS ================= */

const questions = [

{question:"Derivative of x²?",options:["x","2x","x²","1"],correct:1,explanation:"Derivative of x² = 2x."},
{question:"√144 = ?",options:["10","12","14","16"],correct:1,explanation:"12×12 = 144."},
{question:"2³ = ?",options:["6","8","4","9"],correct:1,explanation:"2×2×2 = 8."},
{question:"5×6 = ?",options:["30","25","35","40"],correct:0,explanation:"5×6 = 30."},
{question:"Square of 9?",options:["18","72","81","27"],correct:2,explanation:"9² = 81."},
{question:"10÷2 = ?",options:["4","6","5","3"],correct:2,explanation:"10/2 = 5."},
{question:"7+8 = ?",options:["14","15","16","17"],correct:1,explanation:"7+8 = 15."},
{question:"12×12 = ?",options:["124","144","132","142"],correct:1,explanation:"12×12 = 144."},
{question:"Cube of 3?",options:["9","18","27","12"],correct:2,explanation:"3³ = 27."},
{question:"Value of π?",options:["2.71","3.14","3.41","2.14"],correct:1,explanation:"π ≈ 3.14."},

{question:"HTML stands for?",options:["Hyper Tool Multi Language","Hyper Text Markup Language","High Text Machine Language","None"],correct:1,explanation:"HTML structures webpages."},
{question:"Which language runs in browser?",options:["Python","Java","JavaScript","C++"],correct:2,explanation:"JavaScript runs inside browsers."},
{question:"CSS stands for?",options:["Cascading Style Sheets","Creative Style Sheets","Computer Style Sheets","Color Style Sheets"],correct:0,explanation:"CSS styles webpages."},
{question:"Which company created Windows?",options:["Microsoft","Apple","Google","IBM"],correct:0,explanation:"Microsoft created Windows."},
{question:"Full form of CPU?",options:["Central Processing Unit","Computer Personal Unit","Central Programming Unit","Control Processing Unit"],correct:0,explanation:"CPU means Central Processing Unit."},
{question:"Input device?",options:["Monitor","Keyboard","Printer","Speaker"],correct:1,explanation:"Keyboard inputs data."},
{question:"Which company owns Android?",options:["Apple","Microsoft","Google","Samsung"],correct:2,explanation:"Google develops Android."},
{question:"Protocol for websites?",options:["FTP","HTTP","SMTP","SSH"],correct:1,explanation:"HTTP loads web pages."},
{question:"Temporary storage?",options:["ROM","SSD","RAM","HDD"],correct:2,explanation:"RAM stores temporary data."},
{question:"Tag for hyperlink?",options:["<a>","<p>","<h1>","<div>"],correct:0,explanation:"<a> creates hyperlinks."},

{question:"Speed of light?",options:["3×10⁶","3×10⁸","3×10⁵","3×10⁹"],correct:1,explanation:"Speed of light ≈ 3×10⁸ m/s."},
{question:"Water formula?",options:["CO2","H2O","O2","NaCl"],correct:1,explanation:"Water = H2O."},
{question:"Closest planet to Sun?",options:["Earth","Mercury","Mars","Venus"],correct:1,explanation:"Mercury is closest."},
{question:"Heart chambers?",options:["2","3","4","5"],correct:2,explanation:"Human heart has 4 chambers."},
{question:"Gas plants absorb?",options:["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"],correct:2,explanation:"Plants absorb CO₂."},
{question:"Earth position from Sun?",options:["2nd","3rd","4th","5th"],correct:1,explanation:"Earth is third planet."},
{question:"Water boiling point?",options:["50°C","75°C","100°C","150°C"],correct:2,explanation:"Water boils at 100°C."},
{question:"Largest planet?",options:["Mars","Earth","Jupiter","Venus"],correct:2,explanation:"Jupiter is largest."},
{question:"Largest organ?",options:["Liver","Skin","Heart","Brain"],correct:1,explanation:"Skin is largest organ."},
{question:"Gas humans breathe?",options:["Hydrogen","Oxygen","Nitrogen","Carbon"],correct:1,explanation:"Humans breathe oxygen."}

];

/* ================= VARIABLES ================= */

let currentQuestion=0;
let answers=new Array(questions.length).fill(null);
let timerInterval;
let time=1800;

/* ELEMENTS */

const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextBtn=document.getElementById("next-btn");
const prevBtn=document.getElementById("prev-btn");
const submitBtn=document.getElementById("submit-btn");
const resultSection=document.getElementById("result-section");
const reviewSection=document.getElementById("review-section");

/* ================= LOAD QUESTION ================= */

function loadQuestion(){

const q=questions[currentQuestion];

questionElement.innerHTML=`Q${currentQuestion+1}. ${q.question}`;

answerButtons.innerHTML="";

q.options.forEach((opt,index)=>{

const btn=document.createElement("button");

btn.innerHTML=opt;

btn.classList.add("btn");

if(answers[currentQuestion]===index){
btn.classList.add("selected");
}

btn.onclick=()=>{

answers[currentQuestion]=index;

loadQuestion();

};

answerButtons.appendChild(btn);

});

}

/* ================= NAVIGATION ================= */

nextBtn.onclick=()=>{

if(currentQuestion<questions.length-1){
currentQuestion++;
loadQuestion();
}

};

prevBtn.onclick=()=>{

if(currentQuestion>0){
currentQuestion--;
loadQuestion();
}

};

/* ================= TIMER ================= */

function startTimer(){

timerInterval=setInterval(()=>{

time--;

let minutes=Math.floor(time/60);
let seconds=time%60;

document.getElementById("timer").innerHTML=
`⏱ ${minutes}:${seconds<10?"0":""}${seconds}`;

if(time<=0){
submitExam();
}

},1000);

}

/* ================= SUBMIT ================= */

submitBtn.onclick=submitExam;

function submitExam(){

clearInterval(timerInterval);

let correct=0;

questions.forEach((q,i)=>{
if(answers[i]===q.correct) correct++;
});

let wrong=questions.length-correct;

resultSection.classList.remove("hidden");

const ctx=document.getElementById("resultChart");

new Chart(ctx,{
type:"pie",
data:{
labels:["Correct","Wrong"],
datasets:[{
data:[correct,wrong],
backgroundColor:["#2ecc71","#e74c3c"]
}]
}
});

}

/* ================= REVIEW ================= */

document.getElementById("review-btn").onclick=()=>{

reviewSection.classList.remove("hidden");

const container=document.getElementById("review-container");

container.innerHTML="";

questions.forEach((q,i)=>{

let card=document.createElement("div");

card.classList.add("review-card");

card.innerHTML=`

<h4>Q${i+1}. ${q.question}</h4>

<p>Your Answer:
<span style="color:${answers[i]===q.correct?'green':'red'}">
${q.options[answers[i]] ?? "Not Answered"}
</span>
</p>

<p>Correct Answer:
<span style="color:green">${q.options[q.correct]}</span>
</p>

<p>Explanation: ${q.explanation}</p>

`;

container.appendChild(card);

});

};

/* ================= DARK MODE ================= */

document.getElementById("dark-toggle").onclick=()=>{
document.body.classList.toggle("dark");
};

/* ================= START ================= */

startTimer();
loadQuestion();
