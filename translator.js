/*
 * Rahhal affiliate-link safety helper.
 * This file is intentionally non-destructive: it never changes a link destination,
 * never converts flight links into hotel links, and never injects floating overlays.
 * Current hotel cards already contain their individual CJ deep links in the HTML.
 */
document.addEventListener("DOMContentLoaded", function () {
  const affiliateLinks = document.querySelectorAll(
    'a[href*="jdoqocy.com/click-101918477"]'
  );

  affiliateLinks.forEach(function (link) {
    const relTokens = new Set((link.getAttribute("rel") || "")
      .split(/\s+/)
      .filter(Boolean));

    ["sponsored", "nofollow", "noopener"].forEach(function (token) {
      relTokens.add(token);
    });

    link.setAttribute("rel", Array.from(relTokens).join(" "));
    if (link.target === "_blank") {
      link.setAttribute("rel", Array.from(relTokens).join(" "));
    }
  });
});
