const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

form.addEventListener("submit", async (e)=>{
  e.preventDefault();

  const text = input.value;
  addMessage(text,"user");
  input.value="";

  const loading = addMessage("Mengetik...","bot");

  const res = await fetch("/chat",{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body:JSON.stringify({message:text})
  });

  const data = await res.json();
  loading.remove();
  addMessage(data.reply,"bot");
});

function addMessage(text,type){
  const div=document.createElement("div");
  div.className="msg "+type;
  div.textContent=text;
  messages.appendChild(div);
  messages.scrollTop=messages.scrollHeight;
  return div;
}
