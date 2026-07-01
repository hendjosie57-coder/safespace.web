// --- Interactive Mood Tooltips ---
function selectMood(mood, moodLabel) {
  const responseBox = document.getElementById('mood-response');
  const title = document.getElementById('response-title');
  const text = document.getElementById('response-text');
  
  responseBox.style.display = 'block';
  title.innerText = `You feel: ${moodLabel}`;

  if (mood === 'stressed') {
    text.innerHTML = `<strong>Try a Quick Reset:</strong> Notice 5 things you can see around you right now, 4 things you can physically feel, and 3 things you can hear. Let your brain slow down at its own pace.`;
  } else if (mood === 'sad') {
    text.innerHTML = `<strong>Be Gentle With Yourself:</strong> It is 100% fine to have low-energy days. You do not need to be productive right now. Try sipping a cup of water or warm tea.`;
  } else if (mood === 'tired') {
    text.innerHTML = `<strong>True Rest Needed:</strong> Close your eyes for just three minutes. Unclench your jaw, drop your shoulders, and give yourself permission to do absolutely nothing.`;
  } else if (mood === 'anxious') {
    text.innerHTML = `<strong>A Safe Reminder:</strong> Anxiety is just a wave of energy, and all waves eventually settle. Let's try the Calming Corner on your dashboard right now.`;
  }
}

// --- Calming Corner Breathing Engine ---
let breathingInterval;
let isBreathing = false;

function toggleBreathing() {
  const circle = document.getElementById('breath-circle');
  const text = document.getElementById('breath-text');
  const button = document.getElementById('breath-btn');

  if (!isBreathing) {
    isBreathing = true;
    button.innerText = "Stop Exercise";
    text.innerText = "Inhale slowly...";
    circle.classList.add('inhale');

    let step = 0;
    breathingInterval = setInterval(() => {
      step = (step + 1) % 2;
      if (step === 0) {
        text.innerText = "Inhale slowly...";
        circle.classList.add('inhale');
      } else {
        text.innerText = "Exhale slowly...";
        circle.classList.remove('inhale');
      }
    }, 4000); // Transitions smoothly every 4 seconds
  } else {
    clearInterval(breathingInterval);
    isBreathing = false;
    button.innerText = "Start Breathing";
    text.innerText = "Ready to pause?";
    circle.classList.remove('inhale');
  }
}

// --- Cozy Vent Wall System ---
const mockVents = [
  { text: "Just feeling really overwhelmed with upcoming presentations.", time: "1 hour ago" },
  { text: "Had a misunderstanding with my friend. Hoping things get resolved soon.", time: "3 hours ago" },
  { text: "Exhausted but proud of surviving this heavy week.", time: "1 day ago" }
];

let vents = JSON.parse(localStorage.getItem('vents')) || mockVents;

function renderVents() {
  const wall = document.getElementById('vent-wall');
  wall.innerHTML = ''; 

  // Pastel sticky-note backgrounds
  const colors = ['#ffeaa7', '#ffcad4', '#d4f0f0', '#e3d5ca'];

  vents.forEach((vent, index) => {
    const sticky = document.createElement('div');
    sticky.className = 'vent-sticky';
    sticky.style.backgroundColor = colors[index % colors.length];

    sticky.innerHTML = `
      <p>"${escapeHTML(vent.text)}"</p>
      <div class="vent-time">${vent.time}</div>
    `;
    wall.appendChild(sticky);
  });
}

function postVent() {
  const input = document.getElementById('vent-input');
  const text = input.value.trim();

  if (text === '') {
    alert("Please write down what is on your mind before submitting.");
    return;
  }

  const newVent = {
    text: text,
    time: "Just now"
  };

  vents.unshift(newVent);

  if (vents.length > 6) {
    vents.pop(); // Keeps the dashboard clean and fast
  }

  localStorage.setItem('vents', JSON.stringify(vents));
  input.value = '';
  renderVents();
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

window.onload = function() {
  renderVents();
};
