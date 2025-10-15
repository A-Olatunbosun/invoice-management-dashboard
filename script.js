// Mobile menu toggle
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const sidebar = document.querySelector(".sidebar");
const closeMenuToggle = document.querySelector(".close-button");
const invoiceDetailPanel = document.querySelector(".detail-panel");
const closeDetailPanelBtn = document.querySelector(".close-panel");
const dashboardOverlay = document.querySelector(".overlay");
const viewInvoiceBtn = document.querySelector(".view-invoice");

mobileMenuToggle.addEventListener("click", () => {
  sidebar.classList.add("active");
});

closeMenuToggle.addEventListener("click", () => {
  sidebar.classList.remove("active");
});

viewInvoiceBtn.addEventListener("click", () => {
  invoiceDetailPanel.classList.toggle("active");
  dashboardOverlay.classList.toggle("active");
});

closeDetailPanelBtn.addEventListener("click", () => {
  invoiceDetailPanel.classList.toggle("active");
  dashboardOverlay.classList.toggle("active");
});

if (dashboardOverlay) {
  dashboardOverlay.addEventListener("click", () => {
    invoiceDetailPanel.classList.toggle("active");
    dashboardOverlay.classList.toggle("active");
  });
}

// // Close sidebar when clicking outside on mobile
document.addEventListener("click", (e) => {
  if (window.innerWidth <= 1000) {
    if (!sidebar.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
      sidebar.classList.remove("active");
    }
  }
});

// Prevent sidebar from closing when clicking inside it
sidebar.addEventListener("click", (e) => {
  e.stopPropagation();
});

// Handle window resize
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (window.innerWidth > 1000) {
      sidebar.classList.remove("active");
    }
  }, 250);
});
