import type { AnchorHTMLAttributes } from "react";
import { NAVIGATION_EVENTS } from "../../constants";

export function navigate(path: string) {
  window.history.pushState({}, "", path);
  const  navigationEvent = new PopStateEvent(NAVIGATION_EVENTS.POP);
  window.dispatchEvent(navigationEvent);
}

/**
 * Extend native HTML anchor props to accept all standard anchor properties
 */

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, target, children, onClick, ...props }: LinkProps) {

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Run any custom click handler passed via props first
    if (onClick) onClick(event);

    // Allow default browser behavior if the event was already prevented,
    // or if the user is attempting to open the link in a new window/tab
    if (
      !event.defaultPrevented &&
      event.button === 0 && // Left clicks only
      (!target || target === "_self") && // Only intercept target self
      !(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) // Avoid modifying specialized modifier clicks
    ) {
      event.preventDefault(); // Stop full page reload
      navigate(to); // Perform client-side route transition
    }
  };

  return (
    <a href={to} onClick={handleClick} target={target} {...props}>
      {children}
    </a>
  )
}