const STORIES = [
  { id: 'hist1', title: 'O Gato e o Pote', text: `Era uma vez um gatinho curioso que encontrou um pote de leite... O gatinho aprendeu a dividir e a esperar sua vez.`, audio: null },
  { id: 'hist2', title: 'A Menina e a Lua', text: `Luna queria alcançar a lua, mas aprendeu que as pequenas conquistas contam.`, audio: null }
];

const COMPLETE_WORDS = [
  {word: 'G___', answer: 'GATO', hint:'animal de estimação'},
  {word: 'M_L__R', answer: 'MELHOR', hint:'comparativo de bom'},
  {word: 'C__A', answer: 'CASA', hint:'moradia'},
  {word: 'L__RO', answer: 'LIVRO', hint:'objeto de leitura'},
  {word: 'P_Ç_CA', answer: 'PAÇOCA', hint:'doce de amendoim'}
];

const MATCH_PAIRS = [
  {id:'m1', word:'SOL', imgLabel:'☀️'},
  {id:'m2', word:'LUA', imgLabel:'🌙'}
];

document.addEventListener('DOMContentLoaded', () => {
  // Navegação
  const pages = { home: document.getElementById('home'), stories: document.getElementById('stories'), games: document.getElementById('games'), about: document.getElementById('about') };
  function show(pageKey){
    Object.values(pages).forEach(p=>{p.classList.add('hidden'); p.setAttribute('aria-hidden','true')});
    pages[pageKey].classList.remove('hidden');
    pages[pageKey].setAttribute('aria-hidden','false');
    document.querySelectorAll('.nav-btn').forEach(b=>b.removeAttribute('aria-current'));
    document.getElementById('nav-'+pageKey).setAttribute('aria-current','page');
  }
  document.getElementById('nav-home').addEventListener('click',()=>show('home'));
  document.getElementById('nav-stories').addEventListener('click',()=>show('stories'));
  document.getElementById('nav-games').addEventListener('click',()=>show('games'));
  document.getElementById('nav-about').addEventListener('click',()=>show('about'));
  document.getElementById('goto-stories').addEventListener('click',()=>show('stories'));
  document.getElementById('goto-games').addEventListener('click',()=>show('games'));

  // Completar palavras
  const completeArea = document.getElementById('complete-area');
  let currentComplete = 0;
  function renderComplete(){
    completeArea.innerHTML = '';
    const item = COMPLETE_WORDS[currentComplete];
    const box = document.createElement('div'); box.className='word-box'; box.dataset.correct=item.answer.toUpperCase();
    item.word.split('').forEach(ch=>{
      if(ch==='_' ){ const input=document.createElement('input'); input.className='letter-input'; input.maxLength=1; input.setAttribute('aria-label','Letra'); box.appendChild(input); }
      else { const span=document.createElement('span'); span.className='letter-static'; span.textContent=ch; box.appendChild(span); }
    });
    completeArea.appendChild(box);
    const hint=document.createElement('div'); hint.style.marginTop='8px'; hint.style.color='#444'; hint.textContent='Dica: '+item.hint;
    completeArea.appendChild(hint);
  }
  document.getElementById('check-complete').addEventListener('click',()=>{
    const box = completeArea.querySelector('.word-box');
    const children = box.childNodes;
    let answer='';
    children.forEach(el=>{
      if(el.tagName==='INPUT'){ answer += (el.value||'').toUpperCase(); }
      else if(el.tagName==='SPAN'){ answer += el.textContent.toUpperCase(); }
    });
    const correct = box.dataset.correct;
    const feed = document.getElementById('complete-feedback');
    if(answer===correct){
      feed.textContent='Parabéns! Acertou 🎉';
      currentComplete=(currentComplete+1)%COMPLETE_WORDS.length;
      setTimeout(()=>{ feed.textContent=''; renderComplete(); },1000);
    } else { feed.textContent='Tente novamente.'; }
  });
  renderComplete();

  // Ligar pares
  const matchArea=document.getElementById('match-area');
  const matchFeedback=document.getElementById('match-feedback');
  function shuffle(a){ return a.sort(()=>Math.random()-0.5); }
  function renderMatch(){
    matchArea.innerHTML='';
    const words=shuffle(MATCH_PAIRS.map((p,i)=>({type:'word', id:'w'+i, text:p.word})));
    const images=shuffle(MATCH_PAIRS.map((p,i)=>({type:'img', id:'t'+i, text:p.imgLabel, word:p.word})));
    const colLeft=document.createElement('div'); colLeft.style.display='flex'; colLeft.style.flexDirection='column'; colLeft.style.gap='8px';
    const colRight=colLeft.cloneNode();
    words.forEach(w=>{ const el=document.createElement('div'); el.className='match-item drag-source'; el.draggable=true; el.id=w.id; el.textContent=w.text; el.addEventListener('dragstart',dragStart); colLeft.appendChild(el); });
    images.forEach(t=>{ const el=document.createElement('div'); el.className='match-item'; const target=document.createElement('div'); target.className='match-target'; target.dataset.expect=t.word; target.addEventListener('dragover',e=>e.preventDefault()); target.addEventListener('drop',onDrop); target.textContent=t.text; el.appendChild(target); colRight.appendChild(el); });
    matchArea.appendChild(colLeft); matchArea.appendChild(colRight);
    matchFeedback.textContent='Arraste a palavra até a figura correspondente.';
  }
  function dragStart(e){ e.dataTransfer.setData('text/plain',e.target.id); }
  function onDrop(e){
    const id=e.dataTransfer.getData('text/plain'); const dragged=document.getElementById(id); if(!dragged) return;
    const clone=dragged.cloneNode(true); clone.draggable=false; e.target.innerHTML=''; e.target.appendChild(clone);
    const expect=e.target.dataset.expect;
    if(clone.textContent===expect){ matchFeedback.textContent=`Correto! ${clone.textContent} → ${expect}`; }
    else{ matchFeedback.textContent=`Errado! ${clone.textContent} → ${expect}`; }
  }
  renderMatch();

  // Tabs músicas
  const tabs=document.querySelectorAll('#music-tabs .tab-btn');
  const tabContents=document.querySelectorAll('.tab-content');
  tabs.forEach(tab=>{ tab.addEventListener('click',()=>{
    tabs.forEach(t=>t.setAttribute('aria-selected','false'));
    tabContents.forEach(c=>{ c.classList.add('hidden'); c.setAttribute('aria-hidden','true'); });
    tab.setAttribute('aria-selected','true');
    const targetId=tab.dataset.tab;
    const targetContent=document.getElementById(targetId);
    targetContent.classList.remove('hidden');
    targetContent.setAttribute('aria-hidden','false');
  }); });

  // Quizzes
  function setupQuiz(formId,resultId){
    const form=document.getElementById(formId);
    const result=document.getElementById(resultId);
    form.addEventListener('submit',e=>{
      e.preventDefault();
      result.textContent='Respostas enviadas! ✅';
      form.reset();
    });
  }
  setupQuiz('quiz1','result1');
  setupQuiz('quiz2','result2');
  setupQuiz('quiz3','result3');
});
