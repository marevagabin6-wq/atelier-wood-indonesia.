export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Support clean timber profile URLs as well as their .html filenames.
    const cleanPath = url.pathname.replace(/\/$/, "");
    if (["/teak", "/mahogany", "/mango"].includes(cleanPath)) {
      url.pathname = cleanPath + ".html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  }
};
