# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-07-06

### Added
- Complete modern emoji progress engine featuring specialized indicators: `linear`, `circle`, `dots`, `hearts`, `stars`, `battery`, `loading`, `rainbow`, and `custom`.
- Built-in visual themes: Default, Dark, Neon, Colorful, Emoji, and Pastel.
- Ready-to-use production presets: `gaming()`, `coding()`, `cute()`, `dark()`, `social()`, and `neon()`.
- Manual frame-based animation utilities for terminal/CLI loops: `spinner()`, `wave()`, `pulse()`, and `blink()`.
- Advanced formatting configuration support (RTL layout, reverse direction, character padding/spacing, custom value formatting, and metric toggles).
- Mathematical safeguards and utility validation mechanics (`clamp()`, `normalizePercent()`, `validateEmoji()`, and `formatPercent()`).
- High-performance dual compilation targets (ESM and CJS format engine) via `tsup`.
- Full TypeScript strict-mode declaration systems and typings (`ProgressOptions`, `ThemeOptions`, etc.).
- Complete testing infrastructure powered by Vitest.