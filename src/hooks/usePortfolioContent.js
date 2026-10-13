import { useEffect, useState } from "react";
import {
  fallbackProjects,
  fallbackServices,
  fallbackTestimonials,
} from "../data/portfolioFallback";
import { fetchPortfolioFromWordPress, isWordPressConfigured } from "../services/wordpress";

const usePortfolioContent = () => {
  const [services, setServices] = useState(fallbackServices);
  const [projects, setProjects] = useState(fallbackProjects);
  const [testimonials, setTestimonials] = useState(fallbackTestimonials);

  useEffect(() => {
    if (!isWordPressConfigured()) {
      return;
    }

    let cancelled = false;

    const loadFromWordPress = async () => {
      try {
        const response = await fetchPortfolioFromWordPress();

        if (!response || cancelled) {
          return;
        }

        if (Array.isArray(response.projects) && response.projects.length > 0) {
          setProjects((prev) =>
            response.projects.map((project, index) => ({
              ...project,
              image: project.image || prev[index % prev.length]?.image || "",
            }))
          );
        }

        if (Array.isArray(response.services) && response.services.length > 0) {
          setServices(response.services);
        }

        if (Array.isArray(response.testimonials) && response.testimonials.length > 0) {
          setTestimonials(response.testimonials);
        }
      } catch (error) {
        // Keep app running with fallback content even if WordPress is unavailable.
        console.error("WordPress bilan ulanishda xato:", error);
      }
    };

    loadFromWordPress();

    return () => {
      cancelled = true;
    };
  }, []);

  return { services, projects, testimonials };
};

export default usePortfolioContent;
