
const overlay = document.getElementById('pickerOverlay');
const pickerCards = document.getElementById('pickerCards');
const pickerTitle = document.getElementById('pickerTitle');
const rankGrid = document.getElementById('rankGrid');

const ranks = ['A','K','Q','J','T','9','8','7','6','5','4','3','2'];

let currentGroup = 'hero';
let activeIndex = 0;

const heroCards = [
{rank:'A',suit:'♠'},
{rank:'K',suit:'♦'}
];

const boardCards = [
{rank:'Q',suit:'♣'},
{rank:'J',suit:'♥'},
{rank:'7',suit:'♠'},
{rank:'+',suit:''},
{rank:'+',suit:''}
];

function renderRanks(){
  rankGrid.innerHTML = '';

  ranks.forEach(rank=>{
    const btn = document.createElement('button');
    btn.className = 'rank-btn';
    btn.innerText = rank;

    btn.onclick = ()=>{
      getActiveCard().rank = rank;
      renderPickerCards();
      vibrate();
    };

    rankGrid.appendChild(btn);
  });
}

function getCards(){
  return currentGroup === 'hero' ? heroCards : boardCards;
}

function getActiveCard(){
  return getCards()[activeIndex];
}

function renderPickerCards(){
  pickerCards.innerHTML = '';

  getCards().forEach((card,index)=>{
    const div = document.createElement('div');

    let cls = 'pick-card';

    if(card.suit === '♥' || card.suit === '♦'){
      cls += ' red';
    }

    if(index === activeIndex){
      cls += ' active';
    }

    div.className = cls;
    div.innerText = card.rank + card.suit;

    div.onclick = ()=>{
      activeIndex = index;
      renderPickerCards();
      vibrate();
    };

    pickerCards.appendChild(div);
  });
}

document.querySelectorAll('.suit-btn').forEach(btn=>{
  btn.onclick = ()=>{
    getActiveCard().suit = btn.innerText;
    renderPickerCards();
    vibrate();
  };
});

document.getElementById('editHeroBtn').onclick = ()=>{
  currentGroup = 'hero';
  activeIndex = 0;
  pickerTitle.innerText = 'Hero Cards';
  overlay.classList.remove('hidden');
  renderPickerCards();
};

document.getElementById('editBoardBtn').onclick = ()=>{
  currentGroup = 'board';
  activeIndex = 0;
  pickerTitle.innerText = 'Board Cards';
  overlay.classList.remove('hidden');
  renderPickerCards();
};

document.getElementById('closePicker').onclick = ()=>{
  overlay.classList.add('hidden');
};

function vibrate(){
  if(navigator.vibrate){
    navigator.vibrate(8);
  }
}

renderRanks();

if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js');
}


const positions = ['UTG','HJ','CO','BTN','SB','BB'];
let posIndex = 3;

function setupStepper(minusId, plusId, valueId){
  const minus = document.getElementById(minusId);
  const plus = document.getElementById(plusId);
  const value = document.getElementById(valueId);

  function getNum(){
    return parseInt(value.innerText);
  }

  minus.onclick = ()=>{
    let v = getNum();
    v = Math.max(0, v - 1);
    value.innerText = v + ' BB';
    vibrate();
  };

  plus.onclick = ()=>{
    let v = getNum();
    v += 1;
    value.innerText = v + ' BB';
    vibrate();
  };
}

setupStepper('stackMinus','stackPlus','stackValue');
setupStepper('potMinus','potPlus','potValue');
setupStepper('callMinus','callPlus','callValue');

document.getElementById('positionValue').innerText = positions[posIndex];

document.getElementById('posPrev').onclick = ()=>{
  posIndex = (posIndex - 1 + positions.length) % positions.length;
  document.getElementById('positionValue').innerText = positions[posIndex];
  vibrate();
};

document.getElementById('posNext').onclick = ()=>{
  posIndex = (posIndex + 1) % positions.length;
  document.getElementById('positionValue').innerText = positions[posIndex];
  vibrate();
};


// draggable recommendation sheet

const sheet = document.querySelector('.bottom-sheet');

let startY = 0;
let dragging = false;

sheet.addEventListener('touchstart', (e)=>{
  startY = e.touches[0].clientY;
  dragging = true;
}, {passive:true});

sheet.addEventListener('touchmove', (e)=>{
  if(!dragging) return;

  const currentY = e.touches[0].clientY;
  const diff = startY - currentY;

  if(diff > 40){
    sheet.classList.add('expanded');
  }

  if(diff < -40){
    sheet.classList.remove('expanded');
  }
}, {passive:true});

sheet.addEventListener('touchend', ()=>{
  dragging = false;
});
