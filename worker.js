export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\\/+$/, "") || "/";

    // Always serve the welcome page at the site root.
    if (path === "/") {
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    // Explicit, predictable routes for the main site and timber profiles.
    const routes = {
      "/home": "/home.html",
      "/collections": "/collections.html",
      "/teak": "/teak.html",
      "/mahogany": "/mahogany.html",
      "/mango": "/mango.html"
    };

    if (routes[path]) {
      url.pathname = routes[path];
      return env.ASSETS.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  }
};
