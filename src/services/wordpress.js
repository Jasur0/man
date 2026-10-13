const MAX_ITEMS = 10;

const normalizeBaseUrl = (value) => {
  const trimmed = value.trim().replace(/\/+$/, "");

  if (trimmed.endsWith("/wp-json/wp/v2")) {
    return trimmed;
  }

  if (trimmed.endsWith("/wp-json")) {
    return `${trimmed}/wp/v2`;
  }

  return `${trimmed}/wp-json/wp/v2`;
};

const decodeHtmlEntities = (value = "") => {
  if (!value) {
    return "";
  }

  if (typeof window === "undefined") {
    return value;
  }

  const parser = new DOMParser();
  return parser.parseFromString(value, "text/html").documentElement.textContent || "";
};

const htmlToText = (value = "") => {
  const withoutTags = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return decodeHtmlEntities(withoutTags);
};

const cropText = (value, maxLength = 130) => {
  if (!value || value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength).trimEnd()}...`;
};

const getProjectLink = (post) => {
  const acfUrl = post?.acf?.project_url;
  const metaUrl = post?.meta?.project_url;

  if (typeof acfUrl === "string" && acfUrl.trim()) {
    return acfUrl.trim();
  }

  if (typeof metaUrl === "string" && metaUrl.trim()) {
    return metaUrl.trim();
  }

  return post?.link || "#";
};

const getFeaturedImage = (post) => {
  const media = post?._embedded?.["wp:featuredmedia"]?.[0];
  return media?.source_url || "";
};

const getJson = async (url, { allowNotFound = false } = {}) => {
  const response = await fetch(url);

  if (allowNotFound && response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`WordPress API xatosi: ${response.status} (${url})`);
  }

  return response.json();
};

const getPostsByCustomType = async (apiBase, type) => {
  const params = new URLSearchParams({
    per_page: String(MAX_ITEMS),
    _embed: "1",
    orderby: "date",
    order: "desc",
  });

  return getJson(`${apiBase}/${type}?${params.toString()}`, { allowNotFound: true });
};

const getCategoryId = async (apiBase, slug) => {
  const params = new URLSearchParams({
    slug,
    per_page: "1",
  });

  const categories = await getJson(`${apiBase}/categories?${params.toString()}`);
  return Array.isArray(categories) && categories.length > 0 ? categories[0].id : null;
};

const getPostsByCategory = async (apiBase, slug) => {
  const categoryId = await getCategoryId(apiBase, slug);

  if (!categoryId) {
    return [];
  }

  const params = new URLSearchParams({
    categories: String(categoryId),
    per_page: String(MAX_ITEMS),
    _embed: "1",
    orderby: "date",
    order: "desc",
  });

  const posts = await getJson(`${apiBase}/posts?${params.toString()}`);
  return Array.isArray(posts) ? posts : [];
};

const mapProject = (post, index) => ({
  id: post?.id ?? `wp-project-${index}`,
  image: getFeaturedImage(post),
  title: htmlToText(post?.title?.rendered || "Loyiha"),
  description: cropText(htmlToText(post?.excerpt?.rendered || post?.content?.rendered || "")),
  link: getProjectLink(post),
});

const mapService = (post, index) => ({
  id: post?.id ?? `wp-service-${index}`,
  title: htmlToText(post?.title?.rendered || "Xizmat"),
  description: cropText(htmlToText(post?.excerpt?.rendered || post?.content?.rendered || ""), 160),
});

const mapTestimonial = (post, index) => ({
  id: post?.id ?? `wp-testimonial-${index}`,
  name: htmlToText(post?.title?.rendered || "Mijoz"),
  role: htmlToText(post?.acf?.role || post?.meta?.role || "") || "Mijoz",
  text: cropText(htmlToText(post?.excerpt?.rendered || post?.content?.rendered || ""), 200),
});

export const isWordPressConfigured = () => Boolean(import.meta.env.VITE_WORDPRESS_API_URL?.trim());

export const fetchPortfolioFromWordPress = async () => {
  const rawBaseUrl = import.meta.env.VITE_WORDPRESS_API_URL?.trim();

  if (!rawBaseUrl) {
    return null;
  }

  const projectsCategory = import.meta.env.VITE_WORDPRESS_PROJECTS_CATEGORY || "projects";
  const servicesCategory = import.meta.env.VITE_WORDPRESS_SERVICES_CATEGORY || "services";
  const testimonialsCategory = import.meta.env.VITE_WORDPRESS_TESTIMONIALS_CATEGORY || "testimonials";
  const apiBase = normalizeBaseUrl(rawBaseUrl);

  const [projectsByType, servicesByType, testimonialsByType] = await Promise.all([
    getPostsByCustomType(apiBase, "projects"),
    getPostsByCustomType(apiBase, "services"),
    getPostsByCustomType(apiBase, "testimonials"),
  ]);

  const projectsRaw =
    Array.isArray(projectsByType) && projectsByType.length > 0
      ? projectsByType
      : await getPostsByCategory(apiBase, projectsCategory);

  const servicesRaw =
    Array.isArray(servicesByType) && servicesByType.length > 0
      ? servicesByType
      : await getPostsByCategory(apiBase, servicesCategory);

  const testimonialsRaw =
    Array.isArray(testimonialsByType) && testimonialsByType.length > 0
      ? testimonialsByType
      : await getPostsByCategory(apiBase, testimonialsCategory);

  return {
    projects: projectsRaw.map(mapProject).filter((item) => item.title),
    services: servicesRaw.map(mapService).filter((item) => item.title),
    testimonials: testimonialsRaw.map(mapTestimonial).filter((item) => item.text),
  };
};
