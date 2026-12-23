export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.endsWith("/") && url.pathname.length > 1
      ? url.pathname.slice(0, -1)
      : url.pathname;

    // The site root must always open the welcome page.
    if (path === "/") {
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    // Clean routes for the main site and timber profiles.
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
