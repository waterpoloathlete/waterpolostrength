import topics from "./src/_data/topics.js";

export default function (eleventyConfig) {
  eleventyConfig.addFilter("topicTitle", (slug) => {
    const match = topics.find((t) => t.slug === slug);
    return match ? match.title : slug;
  });

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-US", {
      timeZone: "UTC",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  eleventyConfig.addFilter("htmlDateString", (dateObj) => {
    return new Date(dateObj).toISOString().split("T")[0];
  });

  const slug = (s) => s.replace(/<[^>]+>/g, "").toLowerCase().replace(/&[a-z#0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  eleventyConfig.addFilter("headingIds", (html) =>
    html.replace(/<h2>(.*?)<\/h2>/g, (m, text) => `<h2 id="${slug(text)}">${text}</h2>`));
  eleventyConfig.addFilter("toc", (html) =>
    [...html.matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => ({ id: slug(m[1]), text: m[1].replace(/<[^>]+>/g, "") })));
  eleventyConfig.addFilter("readingTime", (html) =>
    Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).length / 200)));

  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
