// Fallback for the @modal slot: when a URL is NOT the result of an
// intercepted navigation (e.g. you load /intercept-demo/widgets directly),
// there's no modal to show. Rendering null keeps the base page clean
// while still satisfying the "every slot must match" rule.
export default function ModalFallback() {
  return null;
}
