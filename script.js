const diagnosisForm = document.querySelector("[data-diagnosis-form]");
const submissionPanel = document.querySelector("[data-submission-panel]");
const summaryText = document.querySelector("[data-summary-text]");
const copyButton = document.querySelector("[data-copy-summary]");
const closePanelButton = document.querySelector("[data-close-panel]");
const copyStatus = document.querySelector("[data-copy-status]");

function getConfiguredFormUrl() {
  const config = window.SITE_CONFIG || {};
  return typeof config.FORM_URL === "string" ? config.FORM_URL.trim() : "";
}

function buildSummary(formData) {
  return [
    "【免费获客体检提交】",
    `行业：${formData.get("industry") || "未填写"}`,
    `城市：${formData.get("city") || "未填写"}`,
    `主页链接：${formData.get("profile") || "未填写"}`,
    `联系方式：${formData.get("contact") || "未填写"}`,
    `当前问题：${formData.get("problem") || "未填写"}`,
    "",
    "希望获得：3条免费获客建议",
  ].join("\n");
}

function openSubmissionPanel(summary, formUrl = "") {
  summaryText.value = summary;
  submissionPanel.hidden = false;
  copyStatus.textContent = "";
  if (formUrl) {
    copyStatus.textContent = "已打开真实表单；这份摘要可以作为备用复制。";
  }
  copyButton.focus();
}

function closeSubmissionPanel() {
  submissionPanel.hidden = true;
}

if (diagnosisForm) {
  diagnosisForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!diagnosisForm.reportValidity()) {
      return;
    }

    const formData = new FormData(diagnosisForm);
    const summary = buildSummary(formData);
    const formUrl = getConfiguredFormUrl();

    if (formUrl) {
      window.open(formUrl, "_blank", "noopener");
    }

    openSubmissionPanel(summary, formUrl);
  });
}

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(summaryText.value);
      copyStatus.textContent = "已复制，可以发到微信或表单后台。";
    } catch (error) {
      summaryText.select();
      document.execCommand("copy");
      copyStatus.textContent = "已选中文本，请手动复制。";
    }
  });
}

if (closePanelButton) {
  closePanelButton.addEventListener("click", closeSubmissionPanel);
}

if (submissionPanel) {
  submissionPanel.addEventListener("click", (event) => {
    if (event.target === submissionPanel) {
      closeSubmissionPanel();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && submissionPanel && !submissionPanel.hidden) {
    closeSubmissionPanel();
  }
});
