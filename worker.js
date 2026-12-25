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
      "/mango": "/mango.html",
      "/teak-burl": "/teak-burl.html",
      "/chumber-burl": "/chumber-burl.html",
      "/sunburst-burl": "/sunburst-burl.html",
      "/amboyna-burl": "/amboyna-burl.html",
      "/curly-suren": "/curly-suren.html",
      "/curly-mango": "/curly-mango.html",
      "/merbau-burl": "/merbau-burl.html",
      "/asian-rosewood": "/asian-rosewood.html",
      "/curly-cocoa": "/curly-cocoa.html",
      "/spalted-tamarind": "/spalted-tamarind.html"
    };

    if (routes[path]) {
      url.pathname = routes[path];
      return env.ASSETS.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  }
};
