/**
 * CaloDías — Aplicación principal
 * Registro de calorías y actividad diaria
 * Todos los datos se persisten en localStorage.
 * 
 * Security: DOM manipulation uses textContent and createElement only (no innerHTML).
 */

(function () {
  "use strict";

  // ══════════════════════════════════════════
  //  STATE & CONFIG
  // ══════════════════════════════════════════

  const STORAGE_PREFIX = "calodias_";

  /** Current selected date (YYYY-MM-DD) */
  let currentDate = getTodayStr();

  /** Currently selected meal category */
  let currentMealCat = getDefaultMealCategory();

  /** Currently selected food category filter */
  let currentFoodCategory = "todos";

  /** Currently selected activity (from grid) */
  let selectedActivity = null;

  /** Modal state */
  let modalFood = null;
  let modalPortions = 1;

  /** History chart range */
  let historyRange = "week";

  /** Chart instances */
  let caloriesChart = null;
  let activityChart = null;

  // ══════════════════════════════════════════
  //  UTILITY FUNCTIONS
  // ══════════════════════════════════════════

  function getTodayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function getDefaultMealCategory() {
    const hour = new Date().getHours();
    for (const cat of MEAL_CATEGORIES) {
      if (hour >= cat.horaInicio && hour < cat.horaFin) return cat.id;
    }
    return "almuerzo";
  }

  function formatDateDisplay(dateStr) {
    const date = new Date(dateStr + "T12:00:00");
    const today = new Date();
    const todayStr = getTodayStr();
    
    if (dateStr === todayStr) {
      return "Hoy, " + date.toLocaleDateString("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
      });
    }
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (dateStr === yesterday.toISOString().slice(0, 10)) {
      return "Ayer, " + date.toLocaleDateString("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
      });
    }

    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  // ══════════════════════════════════════════
  //  STORAGE FUNCTIONS
  // ══════════════════════════════════════════

  function getStorageKey(type, date) {
    return STORAGE_PREFIX + type + "_" + date;
  }

  function loadData(type, date) {
    try {
      const raw = localStorage.getItem(getStorageKey(type, date));
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveData(type, date, data) {
    localStorage.setItem(getStorageKey(type, date), JSON.stringify(data));
  }

  function getSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + "settings");
      return raw ? JSON.parse(raw) : { goal: 2000 };
    } catch {
      return { goal: 2000 };
    }
  }

  function saveSettings(settings) {
    localStorage.setItem(STORAGE_PREFIX + "settings", JSON.stringify(settings));
  }

  // ══════════════════════════════════════════
  //  DATA OPERATIONS
  // ══════════════════════════════════════════

  function getMeals(date) {
    return loadData("meals", date || currentDate);
  }

  function getActivities(date) {
    return loadData("activities", date || currentDate);
  }

  function addMeal(meal) {
    const meals = getMeals();
    meals.push({
      id: generateId(),
      nombre: meal.nombre,
      calorias: meal.calorias,
      porcion: meal.porcion,
      porciones: meal.porciones || 1,
      categoria: currentMealCat,
      emoji: meal.emoji || "🍽️",
      timestamp: Date.now(),
    });
    saveData("meals", currentDate, meals);
    renderAll();
    showToast(meal.emoji + " " + meal.nombre + " añadido");
  }

  function removeMeal(id) {
    const meals = getMeals().filter(function (m) { return m.id !== id; });
    saveData("meals", currentDate, meals);
    renderAll();
  }

  function addActivity(activity) {
    const activities = getActivities();
    activities.push({
      id: generateId(),
      nombre: activity.nombre,
      duracion: activity.duracion,
      calorias: activity.calorias,
      emoji: activity.emoji || "🏃",
      timestamp: Date.now(),
    });
    saveData("activities", currentDate, activities);
    renderAll();
    showToast(activity.emoji + " " + activity.nombre + " registrado");
  }

  function removeActivity(id) {
    const activities = getActivities().filter(function (a) { return a.id !== id; });
    saveData("activities", currentDate, activities);
    renderAll();
  }

  function getDailySummary(date) {
    const meals = getMeals(date);
    const activities = getActivities(date);
    const consumed = meals.reduce(function (sum, m) {
      return sum + (m.calorias * (m.porciones || 1));
    }, 0);
    const burned = activities.reduce(function (sum, a) { return sum + a.calorias; }, 0);
    return { consumed: consumed, burned: burned, balance: consumed - burned, meals: meals, activities: activities };
  }

  function getHistoryData(range) {
    const days = range === "week" ? 7 : 30;
    const data = [];
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      const summary = getDailySummary(dateStr);
      data.push({
        date: dateStr,
        label: d.toLocaleDateString("es-ES", { weekday: "short", day: "numeric" }),
        consumed: summary.consumed,
        burned: summary.burned,
      });
    }
    return data;
  }

  // ══════════════════════════════════════════
  //  RENDERING
  // ══════════════════════════════════════════

  function renderAll() {
    renderHeader();
    renderDashboard();
    renderMealView();
    renderActivityView();
    if (document.getElementById("view-history").classList.contains("active")) {
      renderHistory();
    }
  }

  function renderHeader() {
    var el = document.getElementById("date-display");
    el.textContent = formatDateDisplay(currentDate);
  }

  // ── Dashboard ──

  function renderDashboard() {
    const settings = getSettings();
    const summary = getDailySummary(currentDate);
    const goal = settings.goal;
    const pct = clamp(summary.consumed / goal, 0, 1.25);

    // Progress ring
    const circle = document.getElementById("progress-ring-circle");
    const circumference = 2 * Math.PI * 85; // ~534.07
    const offset = circumference * (1 - Math.min(pct, 1));
    circle.style.strokeDashoffset = offset;

    // Change color if over
    if (pct > 1) {
      circle.style.stroke = "var(--color-over)";
    } else {
      circle.style.stroke = "";
    }

    // Center text
    document.getElementById("progress-cal-value").textContent = summary.consumed;
    const remaining = goal - summary.consumed;
    var sublabelEl = document.getElementById("progress-remaining");
    if (remaining >= 0) {
      sublabelEl.textContent = "quedan " + remaining + " kcal";
    } else {
      sublabelEl.textContent = Math.abs(remaining) + " kcal de más";
    }

    // Stats
    document.getElementById("stat-consumed").textContent = summary.consumed;
    document.getElementById("stat-burned").textContent = summary.burned;
    document.getElementById("stat-balance").textContent = summary.consumed - summary.burned;

    // Goal input
    document.getElementById("goal-input").value = goal;

    // Meals list
    renderItemList("dashboard-meals-list", summary.meals, "meal");

    // Activities list
    renderItemList("dashboard-activities-list", summary.activities, "activity");
  }

  function renderItemList(containerId, items, type) {
    const container = document.getElementById(containerId);
    container.replaceChildren();

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const emptyEmoji = document.createElement("div");
      emptyEmoji.className = "empty-emoji";
      emptyEmoji.textContent = type === "meal" ? "🍽️" : "🏃";
      const emptyText = document.createElement("p");
      emptyText.textContent = type === "meal"
        ? "No hay comidas registradas"
        : "No hay actividades registradas";
      empty.appendChild(emptyEmoji);
      empty.appendChild(emptyText);
      container.appendChild(empty);
      return;
    }

    items.forEach(function (item) {
      const el = document.createElement("div");
      el.className = "list-item";

      const emoji = document.createElement("span");
      emoji.className = "list-item-emoji";
      emoji.textContent = item.emoji;

      const info = document.createElement("div");
      info.className = "list-item-info";
      const name = document.createElement("div");
      name.className = "list-item-name";
      name.textContent = item.nombre;
      const detail = document.createElement("div");
      detail.className = "list-item-detail";
      if (type === "meal") {
        const catObj = MEAL_CATEGORIES.find(function (c) { return c.id === item.categoria; });
        const portionText = (item.porciones && item.porciones > 1)
          ? item.porciones + " porciones"
          : item.porcion || "";
        detail.textContent = (catObj ? catObj.emoji + " " + catObj.nombre : "") +
          (portionText ? " · " + portionText : "");
      } else {
        detail.textContent = item.duracion + " min";
      }
      info.appendChild(name);
      info.appendChild(detail);

      const cals = document.createElement("span");
      cals.className = "list-item-calories";
      if (type === "meal") {
        cals.textContent = (item.calorias * (item.porciones || 1)) + " kcal";
        cals.style.color = "var(--color-consumed)";
      } else {
        cals.textContent = "-" + item.calorias + " kcal";
        cals.style.color = "var(--color-burned)";
      }

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "list-item-delete";
      deleteBtn.textContent = "✕";
      deleteBtn.setAttribute("aria-label", "Eliminar " + item.nombre);
      deleteBtn.addEventListener("click", function () {
        if (type === "meal") {
          removeMeal(item.id);
        } else {
          removeActivity(item.id);
        }
      });

      el.appendChild(emoji);
      el.appendChild(info);
      el.appendChild(cals);
      el.appendChild(deleteBtn);
      container.appendChild(el);
    });
  }

  // ── Meal View ──

  function renderMealView() {
    renderMealCategoryTabs();
    renderCategoryFilters();
    renderFoodResults();
  }

  function renderMealCategoryTabs() {
    const container = document.getElementById("meal-cat-tabs");
    container.replaceChildren();
    MEAL_CATEGORIES.forEach(function (cat) {
      const btn = document.createElement("button");
      btn.className = "meal-cat-tab" + (currentMealCat === cat.id ? " active" : "");
      btn.textContent = cat.emoji + " " + cat.nombre;
      btn.addEventListener("click", function () {
        currentMealCat = cat.id;
        renderMealCategoryTabs();
      });
      container.appendChild(btn);
    });
  }

  function renderCategoryFilters() {
    const container = document.getElementById("category-filters");
    container.replaceChildren();

    // "Todos" pill
    const allPill = document.createElement("button");
    allPill.className = "category-pill" + (currentFoodCategory === "todos" ? " active" : "");
    allPill.textContent = "Todos";
    allPill.addEventListener("click", function () {
      currentFoodCategory = "todos";
      renderCategoryFilters();
      renderFoodResults();
    });
    container.appendChild(allPill);

    Object.keys(FOOD_CATEGORIES).forEach(function (key) {
      const cat = FOOD_CATEGORIES[key];
      const pill = document.createElement("button");
      pill.className = "category-pill" + (currentFoodCategory === key ? " active" : "");
      pill.textContent = cat.emoji + " " + cat.nombre;
      pill.addEventListener("click", function () {
        currentFoodCategory = key;
        renderCategoryFilters();
        renderFoodResults();
      });
      container.appendChild(pill);
    });
  }

  function renderFoodResults() {
    const container = document.getElementById("food-results");
    container.replaceChildren();

    const query = document.getElementById("food-search-input").value.trim().toLowerCase();

    let foods = FOOD_DATABASE;
    if (currentFoodCategory !== "todos") {
      foods = foods.filter(function (f) { return f.categoria === currentFoodCategory; });
    }
    if (query) {
      foods = foods.filter(function (f) {
        return f.nombre.toLowerCase().indexOf(query) !== -1;
      });
    }

    if (foods.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const emptyEmoji = document.createElement("div");
      emptyEmoji.className = "empty-emoji";
      emptyEmoji.textContent = "🔍";
      const emptyText = document.createElement("p");
      emptyText.textContent = "No se encontraron alimentos";
      empty.appendChild(emptyEmoji);
      empty.appendChild(emptyText);
      container.appendChild(empty);
      return;
    }

    foods.forEach(function (food) {
      const el = document.createElement("div");
      el.className = "food-result-item";
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", food.nombre + ", " + food.calorias + " kcal");

      const emoji = document.createElement("span");
      emoji.className = "food-result-emoji";
      emoji.textContent = food.emoji;

      const info = document.createElement("div");
      info.className = "food-result-info";
      const name = document.createElement("div");
      name.className = "food-result-name";
      name.textContent = food.nombre;
      const portion = document.createElement("div");
      portion.className = "food-result-portion";
      portion.textContent = food.porcion;
      info.appendChild(name);
      info.appendChild(portion);

      const cals = document.createElement("span");
      cals.className = "food-result-cals";
      cals.textContent = food.calorias + " kcal";

      el.appendChild(emoji);
      el.appendChild(info);
      el.appendChild(cals);

      el.addEventListener("click", function () { openPortionModal(food); });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPortionModal(food);
        }
      });

      container.appendChild(el);
    });
  }

  // ── Portion Modal ──

  function openPortionModal(food) {
    modalFood = food;
    modalPortions = 1;
    renderPortionModal();
    document.getElementById("portion-modal").classList.add("active");
  }

  function closePortionModal() {
    document.getElementById("portion-modal").classList.remove("active");
    modalFood = null;
    modalPortions = 1;
  }

  function renderPortionModal() {
    if (!modalFood) return;
    document.getElementById("modal-food-title").textContent =
      modalFood.emoji + " " + modalFood.nombre;
    document.getElementById("modal-food-portion").textContent = modalFood.porcion;
    document.getElementById("portion-value").textContent = modalPortions;

    var totalEl = document.getElementById("modal-calories-total");
    totalEl.replaceChildren();
    var labelText = document.createTextNode("Total: ");
    var strong = document.createElement("strong");
    strong.textContent = (modalFood.calorias * modalPortions) + " kcal";
    totalEl.appendChild(labelText);
    totalEl.appendChild(strong);
  }

  // ── Activity View ──

  function renderActivityView() {
    renderActivityGrid();
    renderItemList("activity-list", getActivities(), "activity");
  }

  function renderActivityGrid() {
    const container = document.getElementById("activity-grid");
    container.replaceChildren();

    ACTIVITY_DATABASE.forEach(function (act) {
      const el = document.createElement("div");
      el.className = "activity-option" +
        (selectedActivity && selectedActivity.nombre === act.nombre ? " selected" : "");
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", act.nombre);

      const emoji = document.createElement("span");
      emoji.className = "activity-option-emoji";
      emoji.textContent = act.emoji;

      const name = document.createElement("span");
      name.className = "activity-option-name";
      name.textContent = act.nombre;

      const rate = document.createElement("span");
      rate.className = "activity-option-rate";
      rate.textContent = "~" + act.caloriasMin + " kcal/min";

      el.appendChild(emoji);
      el.appendChild(name);
      el.appendChild(rate);

      el.addEventListener("click", function () { selectActivity(act); });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectActivity(act);
        }
      });

      container.appendChild(el);
    });
  }

  function selectActivity(act) {
    selectedActivity = act;
    renderActivityGrid();

    const form = document.getElementById("activity-form");
    form.classList.remove("hidden");

    document.getElementById("activity-form-emoji").textContent = act.emoji;
    document.getElementById("activity-form-name").textContent = act.nombre;

    const slider = document.getElementById("duration-slider");
    slider.value = 30;
    updateDurationDisplay();
  }

  function updateDurationDisplay() {
    if (!selectedActivity) return;
    const duration = parseInt(document.getElementById("duration-slider").value, 10);
    document.getElementById("duration-value").textContent = duration;

    const cals = duration * selectedActivity.caloriasMin;
    var estEl = document.getElementById("calories-estimate");
    estEl.replaceChildren();
    var text1 = document.createTextNode("Quemarás aprox. ");
    var strong = document.createElement("strong");
    strong.textContent = cals + " kcal";
    estEl.appendChild(text1);
    estEl.appendChild(strong);
  }

  // ── History View ──

  function renderHistory() {
    const data = getHistoryData(historyRange);
    renderCaloriesChart(data);
    renderActivityChart(data);
    renderHistoryStats(data);
  }

  function renderCaloriesChart(data) {
    const ctx = document.getElementById("chart-calories");
    const settings = getSettings();

    if (caloriesChart) {
      caloriesChart.destroy();
    }

    caloriesChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: data.map(function (d) { return d.label; }),
        datasets: [{
          label: "Consumidas",
          data: data.map(function (d) { return d.consumed; }),
          backgroundColor: "rgba(255, 107, 107, 0.6)",
          borderColor: "rgba(255, 107, 107, 1)",
          borderWidth: 1,
          borderRadius: 6,
          borderSkipped: false,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "rgba(16, 16, 30, 0.9)",
            titleColor: "#f0f0f5",
            bodyColor: "#f0f0f5",
            borderColor: "rgba(255,255,255,0.1)",
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12,
            callbacks: {
              label: function (ctx) { return ctx.parsed.y + " kcal"; },
            },
          },
          annotation: undefined,
        },
        scales: {
          x: {
            grid: { color: "rgba(255,255,255,0.05)" },
            ticks: { color: "rgba(240,240,245,0.5)", font: { family: "Inter", size: 11 } },
          },
          y: {
            grid: { color: "rgba(255,255,255,0.05)" },
            ticks: { color: "rgba(240,240,245,0.5)", font: { family: "Inter", size: 11 } },
            suggestedMax: settings.goal + 200,
          },
        },
      },
    });
  }

  function renderActivityChart(data) {
    const ctx = document.getElementById("chart-activity");

    if (activityChart) {
      activityChart.destroy();
    }

    activityChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.map(function (d) { return d.label; }),
        datasets: [{
          label: "Quemadas",
          data: data.map(function (d) { return d.burned; }),
          borderColor: "#00d4aa",
          backgroundColor: "rgba(0, 212, 170, 0.1)",
          fill: true,
          tension: 0.4,
          pointBackgroundColor: "#00d4aa",
          pointBorderColor: "#0a0a14",
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "rgba(16, 16, 30, 0.9)",
            titleColor: "#f0f0f5",
            bodyColor: "#f0f0f5",
            borderColor: "rgba(255,255,255,0.1)",
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12,
            callbacks: {
              label: function (ctx) { return ctx.parsed.y + " kcal quemadas"; },
            },
          },
        },
        scales: {
          x: {
            grid: { color: "rgba(255,255,255,0.05)" },
            ticks: { color: "rgba(240,240,245,0.5)", font: { family: "Inter", size: 11 } },
          },
          y: {
            grid: { color: "rgba(255,255,255,0.05)" },
            ticks: { color: "rgba(240,240,245,0.5)", font: { family: "Inter", size: 11 } },
            beginAtZero: true,
          },
        },
      },
    });
  }

  function renderHistoryStats(data) {
    const consumed = data.map(function (d) { return d.consumed; });
    const burned = data.map(function (d) { return d.burned; });
    const daysWithData = consumed.filter(function (c) { return c > 0; });

    const avg = daysWithData.length > 0
      ? Math.round(daysWithData.reduce(function (a, b) { return a + b; }, 0) / daysWithData.length)
      : 0;
    const best = daysWithData.length > 0
      ? Math.min.apply(null, daysWithData)
      : 0;
    const total = consumed.reduce(function (a, b) { return a + b; }, 0);
    const burnedTotal = burned.reduce(function (a, b) { return a + b; }, 0);

    document.getElementById("hist-avg").textContent = avg;
    document.getElementById("hist-best").textContent = best;
    document.getElementById("hist-total").textContent = total;
    document.getElementById("hist-burned-total").textContent = burnedTotal;
  }

  // ══════════════════════════════════════════
  //  TOAST NOTIFICATION
  // ══════════════════════════════════════════

  function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3000);
  }

  // ══════════════════════════════════════════
  //  NAVIGATION
  // ══════════════════════════════════════════

  function switchView(viewName) {
    document.querySelectorAll(".view").forEach(function (v) {
      v.classList.remove("active");
    });
    document.querySelectorAll(".nav-tab").forEach(function (t) {
      t.classList.remove("active");
    });
    document.getElementById("view-" + viewName).classList.add("active");
    var tab = document.querySelector('.nav-tab[data-view="' + viewName + '"]');
    if (tab) tab.classList.add("active");

    // Render history charts when switching to history
    if (viewName === "history") {
      // Slight delay so the view is visible before Chart.js measures the canvas
      setTimeout(renderHistory, 50);
    }
  }

  // ══════════════════════════════════════════
  //  EVENT BINDING
  // ══════════════════════════════════════════

  function bindEvents() {
    // Navigation
    document.querySelectorAll(".nav-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        switchView(tab.dataset.view);
      });
    });

    // Date navigation
    document.getElementById("date-prev-btn").addEventListener("click", function () {
      var d = new Date(currentDate + "T12:00:00");
      d.setDate(d.getDate() - 1);
      currentDate = d.toISOString().slice(0, 10);
      renderAll();
    });
    document.getElementById("date-next-btn").addEventListener("click", function () {
      var d = new Date(currentDate + "T12:00:00");
      d.setDate(d.getDate() + 1);
      currentDate = d.toISOString().slice(0, 10);
      renderAll();
    });
    document.getElementById("date-today-btn").addEventListener("click", function () {
      currentDate = getTodayStr();
      renderAll();
    });

    // Goal input
    document.getElementById("goal-input").addEventListener("change", function () {
      var val = parseInt(this.value, 10);
      if (isNaN(val) || val < 500) val = 500;
      if (val > 10000) val = 10000;
      this.value = val;
      var settings = getSettings();
      settings.goal = val;
      saveSettings(settings);
      renderDashboard();
    });

    // Food search
    document.getElementById("food-search-input").addEventListener("input", function () {
      renderFoodResults();
    });

    // Toggle custom food form
    document.getElementById("toggle-custom-food-btn").addEventListener("click", function () {
      document.getElementById("custom-food-form").classList.toggle("hidden");
    });

    // Add custom food
    document.getElementById("add-custom-food-btn").addEventListener("click", function () {
      var nameInput = document.getElementById("custom-food-name");
      var calsInput = document.getElementById("custom-food-cals");
      var portionInput = document.getElementById("custom-food-portion");

      var name = nameInput.value.trim();
      var cals = parseInt(calsInput.value, 10);
      var portion = portionInput.value.trim() || "1 porción";

      if (!name || isNaN(cals) || cals <= 0) {
        showToast("⚠️ Completa nombre y calorías");
        return;
      }

      addMeal({
        nombre: name,
        calorias: cals,
        porcion: portion,
        porciones: 1,
        emoji: "🍽️",
      });

      nameInput.value = "";
      calsInput.value = "";
      portionInput.value = "";
      document.getElementById("custom-food-form").classList.add("hidden");
    });

    // Portion modal
    document.getElementById("portion-minus").addEventListener("click", function () {
      if (modalPortions > 1) {
        modalPortions--;
        renderPortionModal();
      }
    });
    document.getElementById("portion-plus").addEventListener("click", function () {
      if (modalPortions < 20) {
        modalPortions++;
        renderPortionModal();
      }
    });
    document.getElementById("modal-add-btn").addEventListener("click", function () {
      if (modalFood) {
        addMeal({
          nombre: modalFood.nombre,
          calorias: modalFood.calorias,
          porcion: modalFood.porcion,
          porciones: modalPortions,
          emoji: modalFood.emoji,
        });
        closePortionModal();
      }
    });
    document.getElementById("portion-modal").addEventListener("click", function (e) {
      if (e.target === this) {
        closePortionModal();
      }
    });

    // Duration slider
    document.getElementById("duration-slider").addEventListener("input", updateDurationDisplay);

    // Add activity button
    document.getElementById("add-activity-btn").addEventListener("click", function () {
      if (!selectedActivity) return;
      var duration = parseInt(document.getElementById("duration-slider").value, 10);
      var cals = duration * selectedActivity.caloriasMin;
      addActivity({
        nombre: selectedActivity.nombre,
        duracion: duration,
        calorias: cals,
        emoji: selectedActivity.emoji,
      });

      // Reset
      selectedActivity = null;
      document.getElementById("activity-form").classList.add("hidden");
      renderActivityGrid();
    });

    // History range tabs
    document.querySelectorAll(".history-range-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        historyRange = tab.dataset.range;
        document.querySelectorAll(".history-range-tab").forEach(function (t) {
          t.classList.remove("active");
        });
        tab.classList.add("active");
        renderHistory();
      });
    });

    // Keyboard: close modal on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closePortionModal();
      }
    });
  }

  // ══════════════════════════════════════════
  //  INIT
  // ══════════════════════════════════════════

  function init() {
    bindEvents();
    renderAll();
  }

  // Start when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
