// Loaded on every Home Assistant page, so the sidebar can show "itadaki:logo".
import { LOGO } from "./logo.js";

window.customIconsets = window.customIconsets || {};
window.customIconsets.itadaki = async (name) => (name === "logo" ? { path: LOGO } : undefined);
