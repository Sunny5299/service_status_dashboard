const SERVICES = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Operational",
    update: "Payment confirmations are back to normal."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const MIN_SUMMARY_LENGTH = 10;
const MAX_SUMMARY_LENGTH = 120;

const statusFilterEl = document.getElementById("status-filter");
const serviceListEl = document.getElementById("service-list");
const operationalCountEl = document.getElementById("count-operational");
const degradedCountEl = document.getElementById("count-degraded");
const outageCountEl = document.getElementById("count-outage");

const incidentFormEl = document.getElementById("incident-form");
const serviceSelectEl = document.getElementById("service-select");
const summaryInputEl = document.getElementById("incident-summary");
const summaryCounterEl = document.getElementById("summary-counter");
const serviceErrorEl = document.getElementById("service-error");
const summaryErrorEl = document.getElementById("summary-error");
const formFeedbackEl = document.getElementById("form-feedback");

function getBadgeClass(status) {
  switch (status) {
    case "Operational":
      return "badge-operational";
    case "Degraded":
      return "badge-degraded";
    case "Outage":
      return "badge-outage";
    default:
      return "";
  }
}

function renderStatusCounts(services) {
  const counts = {
    Operational: 0,
    Degraded: 0,
    Outage: 0
  };

  for (const service of services) {
    if (Object.prototype.hasOwnProperty.call(counts, service.status)) {
      counts[service.status] += 1;
    }
  }

  operationalCountEl.textContent = String(counts.Operational);
  degradedCountEl.textContent = String(counts.Degraded);
  outageCountEl.textContent = String(counts.Outage);
}

function renderServiceList(selectedStatus) {
  const filtered =
    selectedStatus === "ALL"
      ? SERVICES
      : SERVICES.filter((service) => service.status === selectedStatus);

  serviceListEl.innerHTML = "";

  if (filtered.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-state";
    emptyItem.textContent = "No services match this status.";
    serviceListEl.appendChild(emptyItem);
    return;
  }

  for (const service of filtered) {
    const item = document.createElement("li");
    item.className = "service-card";

    const header = document.createElement("div");
    header.className = "service-card-header";

    const title = document.createElement("h3");
    title.className = "service-name";
    title.textContent = service.name;

    const badge = document.createElement("span");
    badge.className = `status-badge ${getBadgeClass(service.status)}`;
    badge.textContent = service.status;

    const update = document.createElement("p");
    update.className = "service-update";
    update.textContent = service.update;

    header.appendChild(title);
    header.appendChild(badge);
    item.appendChild(header);
    item.appendChild(update);
    serviceListEl.appendChild(item);
  }
}

function updateSummaryCounter() {
  const trimmedLength = summaryInputEl.value.trim().length;
  summaryCounterEl.textContent = `${trimmedLength} / ${MAX_SUMMARY_LENGTH} chars (min ${MIN_SUMMARY_LENGTH})`;

  if (trimmedLength === 0) {
    summaryCounterEl.classList.remove("out-of-range");
  } else if (trimmedLength < MIN_SUMMARY_LENGTH || trimmedLength > MAX_SUMMARY_LENGTH) {
    summaryCounterEl.classList.add("out-of-range");
  } else {
    summaryCounterEl.classList.remove("out-of-range");
  }
}

function validateService() {
  const value = serviceSelectEl.value.trim();
  const isValid = SERVICES.some((service) => service.name === value);

  if (!isValid) {
    serviceErrorEl.textContent = "Please select a valid service.";
    serviceSelectEl.classList.add("input-invalid");
    return false;
  }

  serviceErrorEl.textContent = "";
  serviceSelectEl.classList.remove("input-invalid");
  return true;
}

function validateSummary() {
  const trimmed = summaryInputEl.value.trim();

  if (trimmed.length === 0) {
    summaryErrorEl.textContent = "Incident summary is required (10–120 characters).";
    summaryInputEl.classList.add("input-invalid");
    return false;
  }

  if (trimmed.length < MIN_SUMMARY_LENGTH || trimmed.length > MAX_SUMMARY_LENGTH) {
    summaryErrorEl.textContent = `Incident summary must be between ${MIN_SUMMARY_LENGTH} and ${MAX_SUMMARY_LENGTH} characters after trimming spaces (currently ${trimmed.length}).`;
    summaryInputEl.classList.add("input-invalid");
    return false;
  }

  summaryErrorEl.textContent = "";
  summaryInputEl.classList.remove("input-invalid");
  return true;
}

statusFilterEl.addEventListener("change", (event) => {
  renderServiceList(event.target.value);
});

summaryInputEl.addEventListener("input", () => {
  updateSummaryCounter();
});

incidentFormEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const isServiceValid = validateService();
  const isSummaryValid = validateSummary();

  if (!isServiceValid || !isSummaryValid) {
    formFeedbackEl.textContent = "";
    formFeedbackEl.classList.remove("confirmation");
    return;
  }

  const selectedServiceName = serviceSelectEl.value;
  serviceErrorEl.textContent = "";
  summaryErrorEl.textContent = "";
  serviceSelectEl.classList.remove("input-invalid");
  summaryInputEl.classList.remove("input-invalid");

  formFeedbackEl.textContent = `Demo report accepted for ${selectedServiceName}`;
  formFeedbackEl.classList.add("confirmation");
});

renderStatusCounts(SERVICES);
renderServiceList(statusFilterEl.value);
updateSummaryCounter();