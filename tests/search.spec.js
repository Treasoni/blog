import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

const chinese = [
	"学习笔记",
	"学习",
	"笔记",
	"实践记录",
	"个人博客",
	"博客",
	"关于这个博客",
	"向往自由",
	"按时间",
	"归档",
	"搜索",
	"遇到一个问题",
	"感兴趣的话题",
	"学习笔记和实践记录",
	"试过的方法",
	"图片来源",
];
const examples = new Map([
	["Fuwari", "/posts/guide/"],
	["Markdown", "/posts/markdown/"],
]);
const queries = [...chinese, ...examples.keys(), "纸飞机", "发布测试"];
const missing = "zzpagefindnomatch937451";

test.beforeEach(async ({ page, baseURL }) => {
	// Only the generated site is needed. External icons should not affect CI.
	await page.route("**/*", (route) => {
		const url = new URL(route.request().url());
		return url.origin === baseURL ? route.continue() : route.abort();
	});
});

async function aboutQueries(page) {
	await page.goto("/about/");
	await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
	const body = await page.locator("main [data-pagefind-body]").innerText();
	const terms = chinese.filter((term) => body.includes(term));
	expect(terms, "关于页内容已变化，请更新中文测试词").not.toHaveLength(0);
	return terms;
}

function hasPage(url) {
	return existsSync(join("dist", decodeURI(url), "index.html"));
}

test("Pagefind 中文短语和英文查询返回已生成的页面", async ({ page }) => {
	const methods = [];
	page.on("request", (request) => {
		if (new URL(request.url()).pathname === "/pagefind/pagefind.js") {
			methods.push(request.method());
		}
	});
	const terms = await aboutQueries(page);
	await page.waitForFunction(
		() => typeof window.pagefind?.search === "function",
	);
	expect(methods, "应直接加载 Pagefind 脚本").toEqual(["GET"]);

	for (const term of queries) {
		const urls = await page.evaluate(async (query) => {
			const { results } = await window.pagefind.search(query);
			return Promise.all(results.map(async (hit) => (await hit.data()).url));
		}, term);

		// New articles may match any query and change the order of the results.
		const target = examples.get(term);
		if (terms.includes(term)) {
			expect(urls, `搜索“${term}”应命中关于页`).toContain("/about/");
		} else if (target && hasPage(target)) {
			expect(urls, `搜索“${term}”应命中 ${target}`).toContain(target);
		}
		for (const url of urls) {
			expect(hasPage(url), `搜索“${term}”返回了不存在的页面 ${url}`).toBe(true);
		}
	}
	console.log(
		`Pagefind 通过 ${queries.length} 项查询，包含 ${terms.length} 项关于页中文匹配`,
	);
});

for (const mobile of [false, true]) {
	test(`${mobile ? "手机" : "桌面"}搜索中文、无结果、清空和跳转`, async ({
		page,
	}) => {
		if (mobile) await page.setViewportSize({ width: 390, height: 844 });
		const [term] = await aboutQueries(page);
		await page.goto("/");
		if (mobile) await page.locator("#search-switch").click();
		const input = page.locator(
			mobile ? "#search-bar-inside input" : "#search-bar input",
		);
		const panel = page.locator("#search-panel");
		const about = page.locator(
			'#search-panel:not(.float-panel-closed) a[href="/about/"]',
		);

		await input.fill(term);
		await expect(about).toBeVisible();
		await input.fill(missing);
		await expect(panel.locator("a")).toHaveCount(0);
		await input.fill(term);
		await expect(about).toBeVisible();
		await input.clear();
		await expect(panel.locator("a")).toHaveCount(0);
		await input.fill(term);
		await about.click();
		await expect(page).toHaveURL("/about/");
		await expect(page.locator("main [data-pagefind-body]")).toContainText(term);
	});
}
