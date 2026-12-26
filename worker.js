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
      "/spalted-tamarind": "/spalted-tamarind.html",
      "/amboyna-burl": "/amboyna-burl.html",
      "/brown-curly-wood": "/brown-curly-wood.html",
      "/camphor-wood": "/camphor-wood.html",
      "/teak-burl": "/teak-burl.html",
      "/suren-wood": "/suren-wood.html",
      "/asean-rosewood": "/asean-rosewood.html",
      "/mango-curly-wood": "/mango-curly-wood.html",
      "/amboyna-burl-large": "/amboyna-burl-large.html",
      "/amboyna-sunburst-burl": "/amboyna-sunburst-burl.html",
      "/merbau-wood": "/merbau-wood.html"
    };

    if (routes[path]) {
      url.pathname = routes[path];
      return env.ASSETS.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  }
};
