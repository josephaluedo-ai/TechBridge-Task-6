 // Task information is stored in JavaScript and rendered into the page.
    const tasks = [
      { number: 1, title: "Build the TechBridge Homepage", description: "Create the first version of the TechBridge website using HTML and CSS.", status: "Not Started", duration: "4 – 6 hours", instructions: "HTML5: Creating and structuring webpage content, CSS3: Styling webpages, layouts, colours, and typography.", outcome: "By the end of the challenge, interns should be able to independently design, develop, and present a functional website." },
      { number: 2, title: "Build the TechBridge Programs Experience", description: "Create a Programs experience presenting TechBridge's available learning programs.", status: "Not Started", duration: "4 – 6 hours", instructions: "Apply colours, spacing, typography, Flexbox or Grid, and a media query. Test the page at different screen widths.", outcome: "A responsive webpage that is readable and easy to use on different devices." },
      { number: 3, title: "Build the Internship Tasks Experience", description: "Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.", status: "Not Started", duration: "4 –6 hours", instructions: "Write small examples and connect a button click to a JavaScript function that changes page content.", outcome: "A working interactive page and a stronger understanding of core JavaScript." },
      { number: 4, title: "Build an Interactive Internship Roadmap", description: "Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.", status: "Not Started", duration: "4 – 6 hours", instructions: "Create a small interactive component such as a task list, tab switcher, or FAQ panel without reloading the page.", outcome: "A webpage whose content responds dynamically to user actions." },
      { number: 5, title: "Build the Intern Registration Experience", description: "Create a professional registration and onboarding interface for TechBridge interns.", status: "Not Started", duration: "4 – 6 hours", instructions: "Include a hero section, clear value proposition, supporting content, and a strong call-to-action button.", outcome: "A polished, responsive landing page with a clear purpose." },
      { number: 6, title: "Build the Task Submission System", description: "Create an interface through which interns can prepare and submit their task work.", status: "Not Started", duration: "4 – 6 hours", instructions: "Add an introduction, skills, project cards, and contact section. Keep the layout consistent and responsive.", outcome: "A portfolio website you can share with potential clients or employers." },
      { number: 7, title: "Build the Intern Dashboard", description: "Create a dashboard where an intern can view their profile, progress, tasks and submissions.", status: "Not Started", duration: "4 – 6 hours", instructions: "Add name, email, and message fields. Check required values and display helpful feedback when the form is submitted.", outcome: "An accessible form that validates user input and gives clear feedback." },
      { number: 8, title: "Build the Complete TechBridge Internship Platform", description: "Combine the different components created during the internship into a complete TechBridge platform.", status: "Not Started", duration: "4 – 6 hours", instructions: "Create a Git repository, make meaningful commits, push the project to GitHub, and write a short README.", outcome: "A version-controlled project repository that others can view and understand." }
    ];

    const taskGrid = document.getElementById("taskGrid");
    let currentFilter = "All";
    let selectedTaskNumber = null;

    const statusClass = status => status.toLowerCase().replaceAll(" ", "-");

    function renderTasks() {
      const visibleTasks = tasks.filter(task => currentFilter === "All" || task.status === currentFilter);
      taskGrid.innerHTML = "";
      document.getElementById("taskCountLabel").textContent = `Showing ${visibleTasks.length} of 8 tasks`;
      if (!visibleTasks.length) {
        taskGrid.innerHTML = '<div class="empty-state">No tasks match this filter yet. Try another filter.</div>';
        return;
      }
      visibleTasks.forEach(task => {
        const card = document.createElement("article");
        card.className = "task-card";
        card.innerHTML = `
          <div class="task-top">
            <span class="task-number">0${task.number}</span>
            <span class="pill ${statusClass(task.status)}">${task.status}</span>
          </div>
          <h3>${task.title}</h3>
          <p>${task.description}</p>
          <div class="task-actions">
            <button class="btn btn-secondary view-task" data-number="${task.number}">View Task</button>
            <button class="btn btn-primary complete-task" data-number="${task.number}" ${task.status === "Completed" ? "disabled" : ""}>
              ${task.status === "Completed" ? "Completed ✓" : "Mark as Completed"}
            </button>
          </div>`;
        taskGrid.appendChild(card);
      });
    }

    function updateProgress() {
      const completed = tasks.filter(task => task.status === "Completed").length;
      const remaining = tasks.length - completed;
      const percentage = Math.round((completed / tasks.length) * 100);
      document.getElementById("totalTasks").textContent = tasks.length;
      document.getElementById("completedTasks").textContent = completed;
      document.getElementById("remainingTasks").textContent = remaining;
      document.getElementById("progressPercent").textContent = `${percentage}%`;
      document.getElementById("progressLabel").textContent = `${percentage}% complete`;
      document.getElementById("progressFill").style.width = `${percentage}%`;
      const bar = document.getElementById("progressBar");
      bar.setAttribute("aria-valuenow", percentage);

      const currentTask = tasks.find(task => task.status !== "Completed");
      const statusText = currentTask
        ? `Current task: ${currentTask.number} — ${currentTask.title}`
        : "All 8 tasks completed — excellent work!";
      document.getElementById("trackStatus").textContent = `${statusText} · ${completed} of 8 completed`;
      document.getElementById("welcomeMessage").textContent = completed === 8
        ? "You have completed every task. Celebrate your progress and keep building your skills!"
        : "Keep learning, keep building, and take one practical step forward every day. Your progress is updated as you complete each task.";
    }

    function markCompleted(number) {
      const task = tasks.find(item => item.number === number);
      if (!task || task.status === "Completed") return;
      task.status = "Completed";
      updateProgress();
      renderTasks();
      if (selectedTaskNumber === number) showTaskDetails(number);
    }

    function showTaskDetails(number) {
      const task = tasks.find(item => item.number === number);
      if (!task) return;
      selectedTaskNumber = number;
      document.getElementById("modalTaskNumber").textContent = `TASK ${String(task.number).padStart(2, "0")}`;
      document.getElementById("modalTitle").textContent = task.title;
      document.getElementById("modalDescription").textContent = task.description;
      document.getElementById("modalInstructions").textContent = task.instructions;
      document.getElementById("modalOutcome").textContent = task.outcome;
      document.getElementById("modalDuration").textContent = task.duration;
      const status = document.getElementById("modalStatus");
      status.textContent = task.status;
      status.className = `pill ${statusClass(task.status)}`;
      const completeButton = document.getElementById("modalComplete");
      completeButton.disabled = task.status === "Completed";
      completeButton.textContent = task.status === "Completed" ? "Completed ✓" : "Mark as Completed";
      document.getElementById("taskModal").classList.add("open");
    }

    taskGrid.addEventListener("click", event => {
      const viewButton = event.target.closest(".view-task");
      const completeButton = event.target.closest(".complete-task");
      if (viewButton) showTaskDetails(Number(viewButton.dataset.number));
      if (completeButton) markCompleted(Number(completeButton.dataset.number));
    });

    document.querySelectorAll(".filter-btn").forEach(button => {
      button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach(item => item.classList.toggle("active", item === button));
        renderTasks();
      });
    });

    document.getElementById("modalComplete").addEventListener("click", () => {
      if (selectedTaskNumber !== null) markCompleted(selectedTaskNumber);
    });
    function closeTaskModal() { document.getElementById("taskModal").classList.remove("open"); }
    document.getElementById("closeModal").addEventListener("click", closeTaskModal);
    document.getElementById("taskModal").addEventListener("click", event => {
      if (event.target.id === "taskModal") closeTaskModal();
    });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeTaskModal(); });

    document.getElementById("visitorName").addEventListener("input", event => {
      const name = event.target.value.trim() || "Intern";
      document.getElementById("displayName").textContent = name;
    });
    document.getElementById("trackName").addEventListener("input", event => {
      const track = event.target.value.trim() || "Your selected track";
      document.querySelector(".topbar .eyebrow").textContent = `${track} · Dashboard`;
    });

    const technologyInfo = {
      next: {
        title: "Next.js",
        description: "Next.js is a React framework used to build modern web applications. It adds features such as routing, server rendering, and tools for improving performance and search visibility. Developers commonly use it for websites, dashboards, and full-stack applications.",
        link: "https://nextjs.org/",
        linkText: "Explore Next.js documentation ↗",
        chips: ["React framework", "Routing", "Server rendering", "Full-stack apps"]
      },
      vue: {
        title: "Vue.js",
        description: "Vue.js is a progressive JavaScript framework for building user interfaces. Developers use it to create interactive components and single-page applications, and it can also be added gradually to an existing webpage.",
        link: "https://vuejs.org/",
        linkText: "Explore Vue.js documentation ↗",
        chips: ["JavaScript framework", "Components", "Reactive UI", "Single-page apps"]
      },
      angular: {
        title: "Angular",
        description: "Angular is a TypeScript-based web application framework maintained by Google. It provides a structured approach for building large, feature-rich applications and is commonly used for enterprise platforms and complex business systems.",
        link: "https://angular.dev/",
        linkText: "Explore Angular documentation ↗",
        chips: ["TypeScript", "Enterprise apps", "Components", "Structured framework"]
      },
      backend: {
        title: "Backend Development",
        description: "Backend development is the server-side work that powers an application. It manages data, user accounts, business rules, security, and APIs. The frontend sends requests to the backend, and the backend processes them and returns data for the interface to display.",
        link: "https://developer.mozilla.org/en-US/docs/Learn/Server-side",
        linkText: "Learn about server-side development ↗",
        chips: ["Node.js — JavaScript runtime", "Express.js — Node.js web framework", "Django — Python framework", "Flask — lightweight Python framework", "Laravel — PHP framework", ".NET — Microsoft development platform"]
      }
    };

    function showTechnology(key) {
      const tech = technologyInfo[key];
      const content = document.getElementById("techContent");
      content.innerHTML = `
        <h3>${tech.title}</h3>
        <p>${tech.description}</p>
        <a href="${tech.link}" target="_blank" rel="noopener">${tech.linkText}</a>
        <div class="tech-chips">${tech.chips.map(chip => `<span class="tech-chip">${chip}</span>`).join("")}</div>`;
      document.querySelectorAll(".tech-tab").forEach(button => button.classList.toggle("active", button.dataset.tech === key));
    }
    document.querySelectorAll(".tech-tab").forEach(button => {
      button.addEventListener("click", () => showTechnology(button.dataset.tech));
    });

    renderTasks();
    updateProgress();
    showTechnology("next");