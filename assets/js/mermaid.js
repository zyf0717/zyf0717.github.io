document.addEventListener("DOMContentLoaded", () => {
  const diagrams = Array.from(
    document.querySelectorAll("pre > code.language-mermaid, .language-mermaid pre > code"),
    (code) => ({
      source: code.textContent,
      element: code.closest(".highlighter-rouge") ?? code.parentElement,
    }),
  );
  const mermaid = window.mermaid;
  let rendering = Promise.resolve();

  function renderDiagrams() {
    rendering = rendering.then(async () => {
      const theme = document.documentElement.dataset.theme === "light" ? "neutral" : "dark";
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        htmlLabels: false,
        suppressErrorRendering: true,
        theme,
      });

      for (const [index, diagram] of diagrams.entries()) {
        try {
          const { svg, bindFunctions } = await mermaid.render(`mermaid-${theme}-${index}`, diagram.source);
          const container = document.createElement("div");
          container.className = "mermaid-diagram";
          container.innerHTML = svg;
          diagram.element.replaceWith(container);
          diagram.element = container;
          bindFunctions?.(container);
        } catch (error) {
          console.error("Could not render Mermaid diagram", error);
        }
      }
    });
  }

  renderDiagrams();
  document.addEventListener("site-theme-change", renderDiagrams);
});
