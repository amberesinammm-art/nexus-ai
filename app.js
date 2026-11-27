const form=document.querySelector('#chat-form');
const input=document.querySelector('#message');
const send=document.querySelector('#send');
const welcome=document.querySelector('#welcome');
const conversation=document.querySelector('#conversation');
function showConversation(){welcome.classList.add('hidden');conversation.classList.remove('hidden')}
function addMessage(role,text){const item=document.createElement('div');item.className='message '+role;const icon=document.createElement('div');icon.className='message-icon';icon.textContent=role==='user'?'A':'✧';const body=document.createElement('div');body.className='message-body';body.textContent=text;item.append(icon,body);conversation.append(item);conversation.scrollTop=conversation.scrollHeight;return body}
async function sendMessage(text){const prompt=text.trim();if(!prompt)return;showConversation();addMessage('user',prompt);input.value='';input.style.height='auto';send.disabled=true;const reply=addMessage('assistant','Connecting to your AI service…');reply.classList.add('typing');
try{const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:prompt})});const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||'The AI service is not configured yet.');reply.classList.remove('typing');reply.textContent=data.reply||'I did not receive a response. Please try again.'}
catch(error){reply.classList.remove('typing');reply.textContent=error.message==='Failed to fetch'?'The AI service is not connected yet. Add the secure backend and API key to enable live AI replies.':error.message}
finally{send.disabled=false;input.focus();conversation.scrollTop=conversation.scrollHeight}}
form.addEventListener('submit',event=>{event.preventDefault();sendMessage(input.value)});
input.addEventListener('input',()=>{input.style.height='auto';input.style.height=Math.min(input.scrollHeight,180)+'px'});
document.querySelectorAll('.suggestion').forEach(button=>button.addEventListener('click',()=>sendMessage(button.dataset.prompt)));
document.querySelector('#new-chat').addEventListener('click',()=>{conversation.replaceChildren();conversation.classList.add('hidden');welcome.classList.remove('hidden');input.focus()});