const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const js = fs.readFileSync(path.join(root, "script.js"), "utf8");
const config = fs.existsSync(path.join(root, "site-config.js"))
  ? fs.readFileSync(path.join(root, "site-config.js"), "utf8")
  : "";
const formSetup = fs.existsSync(path.join(root, "FORM_SETUP.MD"))
  ? fs.readFileSync(path.join(root, "FORM_SETUP.MD"), "utf8")
  : "";
const privacy = fs.existsSync(path.join(root, "privacy.html"))
  ? fs.readFileSync(path.join(root, "privacy.html"), "utf8")
  : "";
const terms = fs.existsSync(path.join(root, "terms.html"))
  ? fs.readFileSync(path.join(root, "terms.html"), "utf8")
  : "";
const sampleReportPage = fs.existsSync(path.join(root, "sample-report.html"))
  ? fs.readFileSync(path.join(root, "sample-report.html"), "utf8")
  : "";
const sampleReportMarkdown = fs.existsSync(
  path.join(root, "报告样例", "美甲店获客诊断报告样例.MD"),
)
  ? fs.readFileSync(path.join(root, "报告样例", "美甲店获客诊断报告样例.MD"), "utf8")
  : "";

test("home page includes the first-version acquisition flow", () => {
  assert.match(html, /生意体检室/);
  assert.match(html, /把你的线上主页，改成客户愿意咨询的入口/);
  assert.match(html, /提交主页，免费体检/);
  assert.match(html, /生成免费体检提交摘要/);
});

test("diagnosis form keeps the required customer fields", () => {
  for (const fieldName of ["industry", "city", "profile", "contact", "problem"]) {
    assert.match(html, new RegExp(`name="${fieldName}"`));
  }
});

test("page links its local style and behavior files", () => {
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="site-config\.js"/);
  assert.match(html, /src="script\.js"/);
  assert.match(css, /\.diagnosis-form/);
  assert.match(js, /buildSummary/);
});

test("form integration can be configured without editing page markup", () => {
  assert.match(config, /FORM_URL/);
  assert.match(config, /FORM_PROVIDER/);
  assert.match(js, /getConfiguredFormUrl/);
  assert.match(js, /window\.open\(formUrl/);
});

test("form setup guide explains where to paste the real form link", () => {
  assert.match(formSetup, /飞书表单/);
  assert.match(formSetup, /腾讯问卷/);
  assert.match(formSetup, /site-config\.js/);
});

test("home page links legal and service explanation pages", () => {
  assert.match(html, /href="privacy\.html"/);
  assert.match(html, /href="terms\.html"/);
});

test("privacy and terms pages explain safe first-version delivery", () => {
  assert.match(privacy, /隐私政策/);
  assert.match(privacy, /不收集密码、身份证、银行卡/);
  assert.match(terms, /服务说明/);
  assert.match(terms, /不承诺一定涨粉、一定成交、一定赚钱/);
});

test("home page links to a complete sample diagnosis report", () => {
  assert.match(html, /href="sample-report\.html"/);
  assert.match(sampleReportPage, /美甲店获客诊断报告样例/);
  assert.match(sampleReportPage, /获客评分：38\/60/);
  assert.match(sampleReportPage, /7天整改清单/);
});

test("markdown report sample can be reused as a PDF source", () => {
  assert.match(sampleReportMarkdown, /美甲店获客诊断报告样例/);
  assert.match(sampleReportMarkdown, /最大的问题/);
  assert.match(sampleReportMarkdown, /30天获客计划/);
  assert.match(sampleReportMarkdown, /不承诺一定涨客户/);
});
