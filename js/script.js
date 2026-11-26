
/* =========================================
   THE CHETTINAD - GEORGE WOOD CARVINGS
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // BUSINESS DETAILS
  const BUSINESS_WHATSAPP = "919884491811";

  // =====================================
  // 1. PRELOADER
  // =====================================

  const preloader = document.getElementById("preloader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      if (preloader) {
        preloader.classList.add("hide");
      }
    }, 500);
  });

  // Fallback if page has already loaded
  if (document.readyState === "complete" && preloader) {
    preloader.classList.add("hide");
  }

  // =====================================
  // 2. NAVBAR SCROLL EFFECT
  // =====================================

  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");

  function handleScroll() {
    const scrollPosition = window.scrollY;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollPosition > 50);
    }

    if (backToTop) {
      backToTop.classList.toggle("show", scrollPosition > 400);
    }
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  // =====================================
  // 3. BACK TO TOP
  // =====================================

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // =====================================
  // 4. MOBILE NAVBAR AUTO CLOSE
  // =====================================

  const navbarMenu = document.getElementById("navbarMenu");
  const navLinks = document.querySelectorAll("#navbarMenu .nav-link, #navbarMenu .nav-cta");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (
        navbarMenu &&
        navbarMenu.classList.contains("show") &&
        window.bootstrap
      ) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
        collapse.hide();
      }
    });
  });

  // =====================================
  // 5. SCROLL REVEAL ANIMATION
  // =====================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("active");
    });
  }

  // =====================================
  // 6. COLLECTION TO CUSTOM ORDER
  // =====================================

  const collectionCards = document.querySelectorAll(".collection-card");
  const productType = document.getElementById("productType");

  collectionCards.forEach(card => {

    card.addEventListener("click", () => {

      const selectedDesign = card.dataset.design;

      if (productType && selectedDesign) {
        productType.value = selectedDesign;
      }

    });

  });

  // =====================================
  // 7. CUSTOM ORDER FORM
  // =====================================

  const customOrderForm = document.getElementById("customOrderForm");

  if (customOrderForm) {

    customOrderForm.addEventListener("submit", function(event) {

      event.preventDefault();

      const name = document.getElementById("customerName").value.trim();
      const phone = document.getElementById("customerPhone").value.trim();
      const product = document.getElementById("productType").value;
      const material = document.getElementById("woodType").value;
      const design = document.getElementById("designStyle").value;

      const height = document.getElementById("height").value;
      const length = document.getElementById("length").value;
      const width = document.getElementById("width").value;

      const quantity = document.getElementById("quantity").value;
      const budget = document.getElementById("budget").value;
      const reference = document.getElementById("designReference").value.trim();
      const message = document.getElementById("customMessage").value.trim();

      // VALIDATION

      if (!name || !phone || !product || !quantity) {
        showToast("Please fill all required fields.");
        return;
      }

      if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
        showToast("Please enter a valid phone number.");
        return;
      }

      if (Number(quantity) < 1) {
        showToast("Quantity must be at least 1.");
        return;
      }

      // DIMENSIONS
      const dimensions = [
        height ? `Height: ${height} feet` : "",
        length ? `Length: ${length} feet` : "",
        width ? `Width: ${width} feet` : ""
      ].filter(Boolean).join("\n");

      // WHATSAPP MESSAGE
      const whatsappMessage = `
*CUSTOM WOODEN ORDER ENQUIRY*
━━━━━━━━━━━━━━━━━━

*Customer Details*
Name: ${name}
Phone: ${phone}

*Product Details*
Product: ${product}
Material: ${material || "Not specified"}
Design: ${design || "Not specified"}

*Dimensions*
${dimensions || "Not specified"}

Quantity: ${quantity}

*Budget*
${budget ? "₹" + Number(budget).toLocaleString("en-IN") : "Not specified"}

*Reference Image*
${reference || "Not provided"}

*Additional Requirements*
${message || "No additional details"}

━━━━━━━━━━━━━━━━━━
Please share the quotation and further details.
      `.trim();

      openWhatsApp(whatsappMessage);

    });

  }

  // =====================================
  // 8. CONTACT FORM
  // =====================================

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

      event.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const phone = document.getElementById("contactPhone").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const subject = document.getElementById("contactSubject").value;
      const message = document.getElementById("contactMessage").value.trim();

      if (!name || !phone || !message) {
        showToast("Please complete the required fields.");
        return;
      }

      if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
        showToast("Please enter a valid phone number.");
        return;
      }

      const whatsappMessage = `
*NEW WEBSITE ENQUIRY*
━━━━━━━━━━━━━━━━━━

Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}

Enquiry Type: ${subject}

Message:
${message}

━━━━━━━━━━━━━━━━━━
Sent from The Chettinad website.
      `.trim();

      openWhatsApp(whatsappMessage);

    });

  }

  // =====================================
  // 9. WHATSAPP OPEN FUNCTION
  // =====================================

  function openWhatsApp(message) {

    const encodedMessage = encodeURIComponent(message);

    const whatsappURL =
      `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    showToast("Opening WhatsApp...");
  }

  // =====================================
  // 10. TOAST MESSAGE
  // =====================================

  function showToast(message) {

    const toast = document.getElementById("toastMessage");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timeout);

    showToast.timeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);

  }

  // =====================================
  // 11. IMAGE ERROR FALLBACK
  // =====================================

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", function() {

      this.style.display = "none";

      const parent = this.parentElement;

      if (parent && !parent.querySelector(".image-fallback")) {

        const fallback = document.createElement("div");

        fallback.className = "image-fallback";

        fallback.innerHTML = `
          <div>
            <i class="bi bi-image"></i>
            <p>Image unavailable</p>
          </div>
        `;

        parent.appendChild(fallback);

      }

    });

  });

  // =====================================
  // 12. CUSTOM FORM PRICE DISPLAY
  // =====================================

  const estimatedPrice = document.getElementById("estimatedPrice");

  if (estimatedPrice) {
    estimatedPrice.textContent = "To Be Discussed";
  }

  // =====================================
  // 13. SMOOTH SCROLL
  // =====================================

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

      const targetID = this.getAttribute("href");

      if (!targetID || targetID === "#") return;

      const target = document.querySelector(targetID);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });

  console.log("The Chettinad website JavaScript loaded successfully.");

});
