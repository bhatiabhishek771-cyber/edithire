function setPill(el) {
  document.querySelectorAll('.urgency-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
}

async function postJob() {
  let title = document.getElementById("title").value;
  let budget = document.getElementById("budget").value;
  let desc = document.getElementById("desc").value;
  let category = document.getElementById("category").value;

  if (title === "" || budget === "" || category === "") {
    alert("Please fill all required fields!");
    return;
  }

  await fetch("/jobs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, budget, desc, category })
  });

  document.getElementById("title").value = "";
  document.getElementById("budget").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("category").value = "";

  alert("Job posted successfully!");
  loadJobs();
}

  // Clear inputs
  document.getElementById("title").value = "";
  document.getElementById("budget").value = "";

  loadJobs();
}

// LOAD JOBS
async function loadJobs() {
  let res = await fetch("/jobs");
  let jobs = await res.json();

  let output = "";

  jobs.forEach(job => {
    output += `
      <div class="card">
        <h3>${job.title}</h3>
        <p>Budget: ₹${job.budget}</p>
      </div>
    `;
  });

  document.getElementById("jobs").innerHTML = output;
}

// INITIAL LOAD
loadJobs();
document.getElementById('find-editor').addEventListener('click', function() {
  document.getElementById('hire').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('post-job').addEventListener('click', function() {
  document.getElementById('post').scrollIntoView({ behavior: 'smooth' });
});
// Login button
document.querySelector(".login-btn").addEventListener("click", () => {
  window.location.href = "login.html";
});

// Signup button
document.querySelector(".signup-btn").addEventListener("click", () => {
  window.location.href = "signup.html";
});
let currentFilter = 'all';
let expanded = false;

function setFilter(btn, tag) {
  currentFilter = tag;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilter();
}

function filterEditors() {
  applyFilter();
}

function applyFilter() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const cards = document.querySelectorAll('.ecard');
  let visibleCount = 0;
  cards.forEach(card => {
    const name = card.querySelector('h3').textContent.toLowerCase();
    const spec = card.querySelector('.specialty').textContent.toLowerCase();
    const tag = card.dataset.tag;
    const matchFilter = (currentFilter === 'all' || tag === currentFilter);
    const matchSearch = (name.includes(search) || spec.includes(search));
    if (matchFilter && matchSearch) {
      if (visibleCount < 3 && !expanded) {
        card.style.display = 'block';
      } else if (expanded) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });
}

function toggleViewMore() {
  expanded = !expanded;
  const btn = document.getElementById('viewMoreBtn');
  btn.textContent = expanded ? 'Show Less ↑' : 'View More Editors ↓';
  applyFilter();
}