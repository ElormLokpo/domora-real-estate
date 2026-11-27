"use client";

import { useEffect } from "react";

export default function ScrollAnimations() {
  useEffect(() => {
    const observed = new WeakSet<HTMLElement>();
    const elements = (root: ParentNode = document) => {
      const selector = "[data-reveal], main > section";
      const matches = Array.from(root.querySelectorAll<HTMLElement>(selector));
      if (root instanceof HTMLElement && root.matches(selector)) matches.unshift(root);
      return matches;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const reveal = (element: Element, duration = 650) => {
      element.animate(
        [
          { opacity: 0, transform: "translate3d(0, 22px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ],
        { duration, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)", fill: "both" },
      );
    };

    if (!("IntersectionObserver" in window)) {
      elements().forEach((element) => reveal(element, 0));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    const observe = (root: ParentNode) => {
      elements(root).forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);
        observer.observe(element);
      });
    };

    observe(document);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) observe(node);
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
