const $ = id => document.getElementById(id);
const labels = ['Not visited','Not answered','Answered','Marked for review','Answered & marked for review'];
let questions, current, deadline, interval, active = false;
function ask(title, text, action, run, cancel='Back') {
  $('title').textContent = title;
  $('message').textContent = text;
  $('cancel').hidden = !cancel;
  $('cancel').textContent = cancel;
  $('ok').textContent = action;
  $('ok').onclick = () => { $('modal').close(); run(); };
  $('modal').showModal();
}
$('cancel').onclick = () => $('modal').close();
const rules = 'Choose one option. Select it again or use Clear Response to remove it. Save & Next records your answer. Mark for Review & Next flags the question and saves any selected answer. Saved answers marked for review count.\n\nJumping to a question or section does not save changes. Only saved answers are scored. The test ends automatically at zero.\n\nCorrect +5  ·  Incorrect −1  ·  Skipped 0';
let loading = false;
$('streams').onclick = async e => {
  const button = e.target.closest('button');
  const stream = button?.dataset.stream;
  if (!stream || loading) return;
  loading = true;
  const status = button.querySelector('b');
  const label = status.textContent;
  status.textContent = 'Loading questions…';
  try {
    const response = await fetch('assets/tests/' + stream.toLowerCase() + '.txt');
    if (!response.ok) throw Error();
    start(stream, await response.text());
  } catch {
    ask('Could not load questions', 'Check your connection and select your stream again.', 'OK', () => {}, '');
  } finally {
    status.textContent = label;
    loading = false;
  }
};
// Each line contains a stem, key, three alternatives and solution.
function start(stream, bank) {
  let subject;
  questions = [];
  for (const line of bank.trim().split('\n')) {
    if (line.startsWith('#')) {subject = line.slice(1); continue;}
    const [source,key,a,b,c,why] = line.split('|');
    const [kind,left,right] = source.split('~');
    const format = right ? kind : 'Single choice';
    const parts = {format,left,right};
    const stem = right ? plainText(parts) : source;
    const options = [key,a,b,c];
    for(let i=3;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [options[i],options[j]]=[options[j],options[i]];
    }
    questions.push({...parts,subject,stem,key,options,why,seen:false,flag:false,saved:null,draft:null});
  }
  if (questions.length !== 30) throw Error('Incomplete paper');
  begin(stream);
}
function begin(stream){
  const tabs=$('tabs');
  for(const subject of new Set(questions.map(q=>q.subject))){
    const btn=document.createElement('button');
    btn.textContent=subject;
    btn.onclick=()=>show(questions.findIndex(q=>q.subject===subject));
    tabs.append(btn);
  }
  $('start').hidden=true;
  document.body.classList.add('testing');
  window.scrollTo(0,0);
  $('exam').hidden=false;
  $('stream').textContent=stream;
  active=true;
  deadline=Date.now()+questions.length*60000;
  interval=setInterval(tick,500);
  tick();
  show(0);
}
function tick(){
  const t=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  if(t===tick.last)return;
  tick.last=t;
  $('timer').textContent=[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(n=>String(n).padStart(2,'0')).join(':');
  if(!t) finish(true);
}
function state(q){
  if(!q.seen) return 0;
  if(q.flag) return q.saved===null ? 3 : 4;
  return q.saved===null ? 1 : 2;
}
function paint(){
  const palette=$('palette');
  const legend=$('legend');
  if(!palette.children.length){
    for(const [i] of questions.entries()){
      const button=document.createElement('button');
      button.textContent=i+1;
      palette.append(button);
    }
    legend.innerHTML=labels.map((label,i)=>'<div><b class="s'+i+'"></b>'+label+'</div>').join('');
  }
  const counts=labels.map(()=>0);
  questions.forEach((q,i)=>{
    const k=state(q);
    counts[k]++;
    const btn=palette.children[i];
    if(btn.className!=='s'+k){
      btn.className='s'+k;
      btn.setAttribute('aria-label','Question '+(i+1)+', '+labels[k]);
    }
    if(btn.ariaCurrent!==String(current===i))btn.ariaCurrent=String(current===i);
  });
  counts.forEach((n,i)=>{
    const count=legend.children[i].firstElementChild;
    if(count.textContent!==String(n))count.textContent=n;
  });
}
const numerals=['I','II','III','IV'];
function plainText({format,left,right}){
  if(format!=='Match the following')return [format,left,right].join('\n');
  return format+'\n'+left.split(';').map((v,i)=>'PQRS'[i]+'. '+v).join('\n')+'\n'+right.split(';').map((v,i)=>numerals[i]+'. '+v).join('\n');
}
function renderPrompt(container,q){
  container.replaceChildren();
  if(!q.left){container.textContent=q.stem;return;}
  const label=document.createElement('strong');
  label.className='format';
  label.textContent=q.format;
  container.append(label);
  if(q.format==='Match the following'){
    const table=document.createElement('table');
    table.innerHTML='<thead><tr><th scope="col">List I</th><th scope="col">List II</th></tr></thead>';
    const body=table.createTBody();
    const right=q.right.split(';');
    q.left.split(';').forEach((left,i)=>{
      const row=body.insertRow();
      row.insertCell().textContent='PQRS'[i]+'. '+left;
      row.insertCell().textContent=numerals[i]+'. '+right[i];
    });
    container.append(table);
  }else{
    const context=document.createElement('div');
    context.className=q.format==='Case study'?'passage':'assertion';
    context.textContent=q.left;
    container.append(context, q.right);
  }
}
function panel(open){
  if(!matchMedia('(max-width:900px)').matches)return;
  $('panel').classList.toggle('open',open);
  $('toggle').setAttribute('aria-expanded',open);
}
$('toggle').onclick=()=>panel(!$('panel').classList.contains('open'));
$('done').onclick=()=>panel(false);
document.addEventListener('keydown',e=>{ if(e.key==='Escape')panel(false); });
$('palette').onclick=e=>{
  const btn=e.target.closest('button');
  if(btn) show(Number(btn.textContent)-1);
};
function show(i){
  current=i;
  for(const tab of $('tabs').children)tab.setAttribute('aria-pressed',tab.textContent===questions[i].subject);
  const q=questions[i];
  q.seen=true;
  q.draft=q.saved;
  panel(false);
  $('subject').textContent=q.subject;
  $('number').textContent='Question '+(i+1)+' of '+questions.length;
  $('back').disabled=!i;
  renderPrompt($('stem'),q);
  $('choices').replaceChildren();
  for(const [n,value] of q.options.entries()){
    const option=document.createElement('label');
    const input=document.createElement('input');
    input.type='radio';
    input.name='answer';
    input.checked=value===q.draft;
    input.onclick=()=>{
      if(q.draft===value){input.checked=false;q.draft=null;}
      else q.draft=value;
    };
    option.append(input,String.fromCharCode(65+n)+'. '+value);
    $('choices').append(option);
  }
  paint();
  $('question').scrollTop=0;
  $('stem').focus({preventScroll:true});
}
$('clear').onclick=()=>{
  const q=questions[current];
  q.draft=null;
  for(const input of $('choices').querySelectorAll('input'))input.checked=false;
};
function save(flag){
  const q=questions[current];
  q.saved=q.draft;
  q.flag=flag;
  show((current+1)%questions.length);
}
$('save').onclick=()=>save(false);
$('mark').onclick=()=>save(true);
$('back').onclick=()=>show(current-1);
$('help').onclick=()=>ask('Test instructions',rules,'Continue',()=>{},'');
$('submit').onclick=$('finish').onclick=()=>{
  const counts=labels.map((label,k)=>label+' — '+questions.filter(q=>state(q)===k).length);
  const unsaved=questions[current].draft!==questions[current].saved;
  ask('Exam summary',counts.join('\n')+'\n\n'+(unsaved?'This question has unsaved changes. Go back and press Save & Next to include them.':'Only saved answers will be evaluated.')+'\nYou cannot change answers after submitting.','Submit test',()=>finish(false),'Go back');
};
$('exit').onclick=e=>{
  if(!active)return;
  e.preventDefault();
  ask('Leave the demo?','Your answers will be lost. Submit the test instead to see your score.','Exit demo',()=>location.assign('./'),'Keep working');
};
function finish(timeout){
  if(!active)return;
  active=false;
  clearInterval(interval);
  $('modal').close();
  $('exam').hidden=true;
  document.body.classList.remove('testing');
  $('results').hidden=false;
  let correct=0,wrong=0;
  for(const [i,q] of questions.entries()){

    const good=q.saved===q.key;
    if(good) correct++;
    else if(q.saved!==null) wrong++;
    const box=document.createElement('details');
    const summary=document.createElement('summary');
    summary.textContent=(i+1)+'. '+q.subject+' · '+(good?'Correct':q.saved===null?'Skipped':'Incorrect');
    box.append(summary);
    const prompt=document.createElement('div');
    renderPrompt(prompt,q);
    box.append(prompt);
    for(const line of ['Your answer — '+(q.saved??'Skipped'),'Correct answer — '+q.key,q.why]){
      const p=document.createElement('p');
      p.textContent=line;
      box.append(p);
    }
    $('answers').append(box);
  }
  $('score').textContent=(correct*5-wrong)+' / '+questions.length*5+' marks';
  $('stats').textContent=(timeout?'Time is up. Only saved answers counted. ':'')+correct+' correct · '+wrong+' incorrect · '+(questions.length-correct-wrong)+' skipped';
  $('score').focus();
  window.scrollTo(0,0);
}

$('collapse').onclick=()=>{
  const closed=document.querySelector('.workspace').classList.toggle('collapsed');
  $('collapse').textContent=closed?'‹':'›';
  $('collapse').setAttribute('aria-expanded',!closed);
};
$('all').onclick=()=>{
  ask('Question paper',questions.map((q,i)=>(i+1)+'. '+q.stem+'\n'+q.options.map((v,j)=>String.fromCharCode(65+j)+'. '+v).join('\n')).join('\n\n'),'Return to test',()=>{},'');
  $('modal').scrollTop=0;
};
$('up').onclick=()=>$('question').scrollTop=0;
$('down').onclick=()=>$('question').scrollTop=$('question').scrollHeight;
