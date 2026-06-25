// Compliance language for The Intelligence Stack.
// NOTE: this site is a regulated asset manager's educational content. Final
// wording must be ratified by Westwood compliance before any public hosting.
// See CLAUDE.md guardrails and the SEC Marketing Rule (Rule 206(4)-1).

export const DISCLAIMERS = {
  // Persistent, site-wide footer disclaimer.
  footer:
    'This material is provided for educational and informational purposes only and does not constitute investment advice, a recommendation, or an offer or solicitation to buy or sell any security. Any companies or securities named are mentioned solely to illustrate a theme; they are selected for illustrative purposes (not based on performance), may or may not be held in client accounts, and do not represent all securities purchased, sold, or recommended. Thematic strategies are typically concentrated and may be more volatile than the broad market; there is no guarantee any theme will develop as anticipated or be profitable. Statements that are not historical facts are forward-looking and subject to change without notice. Past performance is not indicative of future results. Investing involves risk, including possible loss of principal.',

  // Short footer tagline shown near the logo.
  educationalTag: 'An educational resource — not investment advice.',

  // Per-exhibit micro-disclaimer placed directly under any company list/diagram.
  illustrative:
    'For illustrative and educational purposes only — not a recommendation. Companies shown are examples of a theme, are not selected based on performance, and do not represent all holdings or recommendations.',

  // Caveat placed under any projection, forecast, or forward-looking figure.
  forwardLooking:
    'Forward-looking statements and third-party projections are estimates that may not prove correct; actual outcomes may differ materially.',

  // Attribution note for third-party data/figures.
  thirdPartyData:
    'Third-party data is provided “as is”; sources are believed reliable but are not guaranteed.',

  // Caveat for the ETF-proxy theme-correlation exhibit.
  correlationNote:
    'Theme correlations use third-party ETFs as proxies, for illustration only — they are not the performance of Westwood or of any fund. Indices and ETFs are unmanaged and cannot be invested in directly. Source: Yahoo Finance. Past correlations do not predict future results.',

  // Standard risks of thematic investing (used on the Thematic Framework page).
  thematicRisks: [
    'Concentration: thematic portfolios focus on a narrower set of companies and industries than the broad market.',
    'Higher volatility and idiosyncratic risk: returns may be less explained by traditional market factors.',
    'Timing and narrative risk: themes can become crowded and richly valued, and a trend may take longer to develop — or may not develop as expected.',
    'No guarantee of benefit: there is no assurance that a theme, or any company associated with it, will benefit as anticipated.',
  ],
} as const;
