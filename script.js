const quiz=[

{
question:"Have you practiced sport during the last month?",
options:[
"5 times or more per week",
"2-4 times per week",
"Less than 4 times per month",
"I don't practice sport"
],
answer:1
},

{
question:"Which language is used for web pages?",
options:[
"Python",
"HTML",
"C",
"Java"
],
answer:1
},

{
question:"Which is the capital of India?",
options:[
"Delhi",
"Mumbai",
"Hyderabad",
"Chennai"
],
answer:0
},

{
question:"Which tag creates a paragraph?",
options:[
"<h1>",
"<img>",
"<p>",
"<table>"
],
answer:2
},

{
question:"CSS stands for?",
options:[
"Cascading Style Sheets",
"Computer Style Sheets",
"Creative Style Sheets",
"Color Style Sheets"
],
answer:0
}

];

let current=0;
let score=0;

loadQuestion();

function loadQuestion(){

document.getElementById("question").innerHTML=
"Question "+(current+1)+"/"+quiz.length+"<br><br>"+quiz[current].question;

document.getElementById("op1").innerHTML=quiz[current].options[0];
document.getElementById("op2").innerHTML=quiz[current].options[1];
document.getElementById("op3").innerHTML=quiz[current].options[2];
document.getElementById("op4").innerHTML=quiz[current].options[3];

let radio=document.getElementsByName("answer");

for(let i=0;i<radio.length;i++)
radio[i].checked=false;

}

function nextQuestion(){

let radio=document.getElementsByName("answer");
let selected=-1;

for(let i=0;i<radio.length;i++)
{
if(radio[i].checked)
selected=i;
}

if(selected==-1)
{
alert("Please select an answer");
return;
}

if(selected==quiz[current].answer)
score++;

current++;

if(current<quiz.length)
{
loadQuestion();
}
else
{
document.querySelector(".quiz-box").innerHTML=
"<h1>Quiz Completed</h1>"+
"<h2>Your Score : "+score+"/"+quiz.length+"</h2>"+
"<button onclick='location.reload()'>Restart Quiz</button>";
}

}