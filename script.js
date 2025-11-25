// ===== DATA (edit these) =====

// Notices (used on home and notice page)
const notices = [
  {
    title: "SSC Examinees 2025 – Form Fill-up Schedule Published",
    date: "2025-11-10",
    type: "SSC",
    file: "files/ssc-form-fillup-2025.pdf"
  },
  {
    title: "Half-Yearly Examination Routine for Classes VI–X (2025)",
    date: "2025-11-03",
    type: "Exam",
    file: "files/routine-2025.pdf"
  },
  {
    title: "School Closed on Victory Day (16 December)",
    date: "2025-11-20",
    type: "Holiday",
    file: ""
  },
  {
    title: "Guardian Meeting for SSC Candidates",
    date: "2025-10-28",
    type: "Meeting",
    file: ""
  },
  {
    title: "Annual Sports & Cultural Program Schedule",
    date: "2025-09-15",
    type: "Program",
    file: ""
  }
];

// Result data (demo)
const resultsData = [
  {
    year: "2025",
    className: "Ten",
    roll: 1,
    name: "Rahim Hossain",
    group: "Science",
    gpa: "5.00",
    grade: "A+",
    status: "Passed"
  },
  {
    year: "2025",
    className: "Ten",
    roll: 2,
    name: "Karima Akter",
    group: "Business Studies",
    gpa: "4.80",
    grade: "A",
    status: "Passed"
  },
  {
    year: "2024",
    className: "Nine",
    roll: 5,
    name: "Sumaiya Khatun",
    group: "Science",
    gpa: "4.60",
    grade: "A",
    status: "Promoted"
  },
  {
    year: "2023",
    className: "Eight",
    roll: 3,
    name: "Mamun Sheikh",
    group: "General",
    gpa: "4.10",
    grade: "A-",
    status: "Promoted"
  }
];

window.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Language init
  initLanguage();

  // Home page notice list (preview)
  const noticeList = document.getElementById("noticeList");
  if (noticeList) renderNoticeList(noticeList, 4);

  // Notice table (notice page)
  const noticeTableBody = document.getElementById("noticeTableBody");
  if (noticeTableBody) renderNoticeTable(noticeTableBody);

  // Result form
  const resultForm = document.getElementById("resultForm");
  if (resultForm) {
    resultForm.addEventListener("submit", handleResultSearch);
  }
});

// ===== LANGUAGE TOGGLE =====
function initLanguage() {
  const buttons = document.querySelectorAll("[data-set-lang]");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.setLang);
    });
  });

  // default
  setLanguage("en");
}

function setLanguage(lang) {
  document.querySelectorAll(".lang").forEach((el) => {
    if (el.classList.contains("lang-" + lang)) {
      el.style.display = "";
    } else {
      el.style.display = "none";
    }
  });

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.classList.toggle("active-lang", btn.dataset.setLang === lang);
  });
}

// ===== NOTICE RENDER =====
function renderNoticeList(container, limit) {
  container.innerHTML = "";
  const items = limit ? notices.slice(0, limit) : notices;

  items.forEach((n) => {
    const li = document.createElement("li");
    li.className = "notice-item";
    const fileLink = n.file
      ? `<br><a href="${n.file}" class="notice-download" style="font-size:0.76rem;color:#1565c0;" download>Download PDF</a>`
      : "";

    li.innerHTML = `
      <div>
        <span class="notice-tag">${n.type}</span>
        <span class="notice-title">${n.title}</span>
        ${fileLink}
      </div>
      <div class="notice-meta">
        ${n.date}
      </div>
    `;
    container.appendChild(li);
  });
}

function renderNoticeTable(tbody) {
  tbody.innerHTML = "";
  notices.forEach((n, index) => {
    const tr = document.createElement("tr");
    const filePart = n.file
      ? `<a href="${n.file}" download>Download</a>`
      : "-";
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${n.date}</td>
      <td>${n.type}</td>
      <td>${n.title}</td>
      <td>${filePart}</td>
    `;
    tbody.appendChild(tr);
  });
}

// ===== RESULT SEARCH =====
function handleResultSearch(e) {
  e.preventDefault();
  const year = document.getElementById("resultYear").value;
  const cls = document.getElementById("resultClass").value;
  const roll = parseInt(document.getElementById("resultRoll").value, 10);
  const resultOutput = document.getElementById("resultOutput");

  const found = resultsData.find(
    (r) => r.year === year && r.className === cls && r.roll === roll
  );

  if (!resultOutput) return;

  if (found) {
    resultOutput.innerHTML = `
      <p class="result-status-ok">✅ Result Found</p>
      <p><strong>Name:</strong> ${found.name}</p>
      <p><strong>Class:</strong> ${found.className}</p>
      <p><strong>Group:</strong> ${found.group}</p>
      <p><strong>Roll:</strong> ${found.roll}</p>
      <p><strong>Exam Year:</strong> ${found.year}</p>
      <p><strong>GPA:</strong> ${found.gpa}</p>
      <p><strong>Grade:</strong> ${found.grade}</p>
      <p><strong>Status:</strong> ${found.status}</p>
    `;
  } else {
    resultOutput.innerHTML = `
      <p class="result-status-bad">❌ Result Not Found</p>
      <p>Please check Year, Class and Roll number and try again.</p>
      <p style="font-size:0.78rem; color:#777;">
        If you believe this is a mistake, please contact the school office with the admit card.
      </p>
    `;
  }
}
