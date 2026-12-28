// ============================================================================
// GSAP SETUP
// ============================================================================
// Registers the ScrollTrigger plugin exactly once and re-exports `gsap` so
// every other animation script imports from this one file instead of
// importing "gsap"/"gsap/ScrollTrigger" directly and re-registering the
// plugin repeatedly.
//
// Never use `once: true` on a ScrollTrigger here. It makes the trigger
// remove itself as soon as it's passed. When the page loads already scrolled
// (reload near the bottom, back button), several remove themselves while
// ScrollTrigger is still looping over its list; it then reads a missing entry,
// throws, and every later reveal stays in its hidden start state.
// ============================================================================
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
