// 财新去广告。仅处理搜索推荐词及文章热推接口。
(() => {
  const url = typeof $request === "undefined" ? "" : $request.url;
  const response = typeof $response === "undefined" ? null : $response;
  const route = /^https:\/\/gateway\.caixin\.com\/api\/app-api\/(?:search\/getkeyword|articlesHotRecommend\/getHotRecommendArticles)\/?(?:[?#]|$)/;
  if (!route.test(url) || !response || Number(response.status) !== 200 ||
      typeof response.body !== "string") return $done({});

  let payload;
  try {
    payload = JSON.parse(response.body);
  } catch (_) {
    return $done({});
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload) ||
      !Object.keys(payload).length || payload.success === false || payload.error) return $done({});

  return $done({ body: "{}" });
})();
