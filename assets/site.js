(() => {
  // 1. Mobile navigation toggle
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 2. Process lead-time estimator on index.html
  const qtySelect = document.getElementById("est-qty");
  const craftSelect = document.getElementById("est-craft");
  const outSample = document.getElementById("est-sample");
  const outProd = document.getElementById("est-prod");
  const outTotal = document.getElementById("est-total");

  function updateEstimator() {
    if (!qtySelect || !craftSelect || !outSample || !outProd || !outTotal) return;
    const qty = Number(qtySelect.value);
    const craft = craftSelect.value;

    let sampleDays = 7;
    if (craft === "standard") sampleDays = 7;
    if (craft === "detailed") sampleDays = 10;
    if (craft === "complex") sampleDays = 14;

    let prodDays = 25;
    if (qty <= 1000) prodDays = 22;
    else if (qty <= 5000) prodDays = 28;
    else if (qty <= 20000) prodDays = 35;
    else prodDays = 45;

    if (craft === "complex") prodDays += 5;

    outSample.textContent = `${sampleDays}–${sampleDays + 3} 天`;
    outProd.textContent = `${prodDays}–${prodDays + 5} 天`;
    outTotal.textContent = `约 ${sampleDays + prodDays} 天`;
  }

  if (qtySelect && craftSelect) {
    qtySelect.addEventListener("change", updateEstimator);
    craftSelect.addEventListener("change", updateEstimator);
    updateEstimator();
  }

  // 3. Product category filters & modal lightbox on products.html
  const filterBtns = document.querySelectorAll("[data-filter]");
  const prodCards = document.querySelectorAll(".product-card");
  if (filterBtns.length && prodCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.getAttribute("data-filter");
        prodCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          card.style.display = target === "all" || cat === target ? "flex" : "none";
        });
      });
    });
  }

  const modal = document.getElementById("product-modal");
  if (modal && prodCards.length) {
    const mImg = document.getElementById("modal-img");
    const mTag = document.getElementById("modal-tag");
    const mTitle = document.getElementById("modal-title");
    const mDesc = document.getElementById("modal-desc");
    const mSize = document.getElementById("modal-size");
    const mFabric = document.getElementById("modal-fabric");
    const mMoq = document.getElementById("modal-moq");
    const mCta = document.getElementById("modal-cta");
    const mClose = document.getElementById("modal-close");

    prodCards.forEach((card) => {
      card.addEventListener("click", () => {
        const title = card.getAttribute("data-title") || "";
        mImg.src = card.getAttribute("data-img") || "";
        mImg.alt = title;
        mTag.textContent = card.getAttribute("data-cat-label") || "";
        mTitle.textContent = title;
        mDesc.textContent = card.getAttribute("data-desc") || "";
        mSize.textContent = card.getAttribute("data-size") || "20–35cm 可定制";
        mFabric.textContent = card.getAttribute("data-fabric") || "超柔短毛绒 / PP棉";
        mMoq.textContent = card.getAttribute("data-moq") || "1,000 件起";
        mCta.href = `contact.html?ref=${encodeURIComponent(title)}`;
        modal.classList.add("open");
      });
    });

    const closeModal = () => modal.classList.remove("open");
    if (mClose) mClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  // 4. FAQ accordion + search on faq.html
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (btn) {
      btn.addEventListener("click", () => {
        item.classList.toggle("open");
      });
    }
  });

  const faqSearch = document.getElementById("faq-search-input");
  const faqCatBtns = document.querySelectorAll("[data-faq-cat]");
  let activeFaqCat = "all";

  function applyFaqFilter() {
    const kw = (faqSearch ? faqSearch.value : "").trim().toLowerCase();
    faqItems.forEach((item) => {
      const cat = item.getAttribute("data-cat") || "";
      const txt = item.textContent.toLowerCase();
      const matchCat = activeFaqCat === "all" || cat === activeFaqCat;
      const matchKw = !kw || txt.includes(kw);
      item.style.display = matchCat && matchKw ? "block" : "none";
    });
  }

  if (faqSearch) faqSearch.addEventListener("input", applyFaqFilter);
  faqCatBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      faqCatBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFaqCat = btn.getAttribute("data-faq-cat") || "all";
      applyFaqFilter();
    });
  });

  // 5. Contact form interactive brief generator on contact.html
  const inquiryForm = document.getElementById("inquiry-form");
  if (inquiryForm) {
    const params = new URLSearchParams(window.location.search);
    const refProd = params.get("ref");
    const briefInput = document.getElementById("f-brief");
    if (refProd && briefInput && !briefInput.value) {
      briefInput.value = `参考款式：「${refProd}」，希望沟通尺寸、面料与打样排期。`;
    }

    const fileInput = document.getElementById("f-file");
    const previewWrap = document.getElementById("file-preview");
    if (fileInput && previewWrap) {
      fileInput.addEventListener("change", () => {
        previewWrap.innerHTML = "";
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = document.createElement("img");
          img.src = String(ev.target.result || "");
          img.style.maxHeight = "140px";
          img.style.borderRadius = "12px";
          img.style.marginTop = "8px";
          img.style.border = "1px solid #e7e1d6";
          previewWrap.appendChild(img);
        };
        reader.readAsDataURL(file);
      });
    }

    const summaryBox = document.getElementById("summary-box");
    const summaryText = document.getElementById("summary-text");
    const copyBtn = document.getElementById("copy-summary-btn");

    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("f-name").value.trim() || "未填写";
      const contact = document.getElementById("f-contact").value.trim() || "未填写";
      const cat = document.getElementById("f-category").value;
      const qty = document.getElementById("f-qty").value;
      const size = document.getElementById("f-size").value.trim() || "待定";
      const eco = document.getElementById("f-eco").value;
      const brief = document.getElementById("f-brief").value.trim() || "待进一步沟通";

      const lines = [
        "【毛绒玩具定制需求单】",
        `联系人：${name}`,
        `联系方式：${contact}`,
        `产品类型：${cat}`,
        `预计订购量：${qty}`,
        `目标尺寸：${size}`,
        `面料与环保要求：${eco}`,
        `创意与细节说明：${brief}`,
      ].join("\n");

      if (summaryText && summaryBox) {
        summaryText.textContent = lines;
        summaryBox.classList.add("show");
        summaryBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    if (copyBtn && summaryText) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(summaryText.textContent || "");
          copyBtn.textContent = "已复制到剪贴板 ✓";
          setTimeout(() => {
            copyBtn.textContent = "一键复制需求单";
          }, 2500);
        } catch {
          copyBtn.textContent = "请手动全选上方内容复制";
        }
      });
    }
  }
})();
