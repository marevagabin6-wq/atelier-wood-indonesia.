// worker.js
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.endsWith("/") && url.pathname.length > 1
      ? url.pathname.slice(0, -1)
      : url.pathname;

    // Let Cloudflare Static Assets resolve "/" to index.html.
    // Do not rewrite "/" to "/index.html" here: that can trigger
    // a redirect loop when the asset handler applies HTML routing.
    const routes = {
      "/home": "/home.html",
      "/about": "/about.html",
      "/supply": "/supply.html",
      "/quality": "/quality.html",
      "/contact": "/contact.html",
      "/collections": "/collections.html",
      "/journal": "/journal.html",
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

export default worker_default;
