"use strict";

// Replace an empty value when the corresponding resource becomes public.
const resourceLinks = { paper: "", supp: "", code: "https://github.com/CarefreeSun/VideoTokenCodec", arxiv: "" };
document.querySelectorAll("[data-resource]").forEach(link => {
  link.href = resourceLinks[link.dataset.resource] || "./";
});

const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab) {
  tabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", event => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      selectTab(tabs[next]);
      tabs[next].focus();
    }
  });
});

const dialog = document.getElementById("figure-dialog");
const enlarged = document.getElementById("enlarged-figure");
document.querySelectorAll("[data-zoom]").forEach(button => {
  button.addEventListener("click", () => {
    const source = button.querySelector("img");
    enlarged.src = button.dataset.zoom;
    enlarged.alt = source.alt;
    document.getElementById("dialog-caption").textContent = button.getAttribute("aria-label").replace(/^Enlarge (the )?/i, "");
    dialog.showModal();
  });
});
document.getElementById("close-figure").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});

const copyButton = document.getElementById("copy-citation");
copyButton.addEventListener("click", async () => {
  const citation = document.getElementById("bibtex").textContent;
  const status = document.getElementById("copy-status");
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(citation);
    } else {
      const field = document.createElement("textarea");
      field.value = citation;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Clipboard unavailable");
    }
    copyButton.textContent = "Copied";
    status.textContent = "Citation copied to clipboard.";
    setTimeout(() => { copyButton.textContent = "Copy citation"; }, 2200);
  } catch {
    status.textContent = "Copy unavailable. Select the citation text and copy it manually.";
    copyButton.textContent = "Select to copy";
    const range = document.createRange();
    range.selectNodeContents(document.getElementById("bibtex"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
});
