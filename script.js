const API_KEY = ""

async function recommendCareer() {

const interest = document.getElementById("interest").value;

const result = document.getElementById("result");

const loading = document.getElementById("loading");

if(interest===""){
result.innerHTML="<h3>Please enter your interest.</h3>";
return;
}

loading.style.display="block";
result.innerHTML="";

const prompt=`
You are an AI Career Mentor.

Based on this interest: ${interest}

Provide the answer in HTML format.

Include:

Career Name

Career Description

Required Skills

Learning Roadmap

Top Companies

Average Salary in India

Best Free Courses

Future Scope

Interview Preparation Tips

Use headings and bullet points.
`;

try{

const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

contents:[
{
parts:[
{
text:prompt
}
]
}
]

})

});

const data = await response.json();

console.log(data);

if (!data.candidates) {
    loading.style.display = "none";
    result.innerHTML = "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
    return;
}

loading.style.display = "none";

result.innerHTML = data.candidates[0].content.parts[0].text;
}



catch(error){
   console.log(error);
   loading.style.display = "none";
   result.innerHTML = error.message;
}
}
function sendMessage(){

const input=document.getElementById("userInput");
const chat=document.getElementById("chatBox");

const text=input.value.trim();

if(text==="") return;

chat.innerHTML+=`
<div class="user-message">
${text}
</div>
`;

setTimeout(()=>{

chat.innerHTML+=`
<div class="bot-message">
🤖 AI Response:<br>
Great choice! Keep learning, build projects, and improve your problem-solving skills. You can also explore free courses and create a strong portfolio.
</div>
`;

chat.scrollTop=chat.scrollHeight;

},1000);

input.value="";

}

