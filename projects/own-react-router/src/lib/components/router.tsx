import { useState, useEffect, Children, isValidElement, type ComponentType } from "react";
import NotFound from "./not-found";
import { match } from "path-to-regexp";
import { NAVIGATION_EVENTS } from "../../constants";
import { getCurrentPath } from "../utils/get-current-path";

export type RouteParams = Partial<Record<string, string | string[]>>

export interface RouteProps {
  path: string,
  Component: ComponentType<{ routeParams: RouteParams }>
}

export interface RouterProps {
  routes: RouteProps[]
  defaultComponent?: ComponentType<{ routeParams: RouteParams }>
  children: React.ReactNode
}

export function Router ({ routes, defaultComponent: DefaultComponent = NotFound, children }: RouterProps) {
  const [currentPath, setCurrentPath] = useState(getCurrentPath());

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener(NAVIGATION_EVENTS.POP, handlePopState);

    return () => {
      window.removeEventListener(NAVIGATION_EVENTS.POP, handlePopState);
    };
  }, []);

  const routesFromChildren = Children.toArray(children).flatMap((child) => {
    if (!isValidElement(child)) return [];

    const { props, type } = child;
    const routeName = typeof type === "function" ? type.name : typeof type === "string" ? type : undefined;

    return routeName === "Route" ? [props as RouteProps] : [];
  });

  const routesToUse = routes.concat(routesFromChildren);

  let View: ComponentType<{ routeParams: RouteParams }> | null = null;
  let routeParams: RouteParams = {}

  View = routesToUse.find(({ path }) => {
    if (path === currentPath) return true;
    const matchesFn = match(path, { decode: decodeURIComponent });
    const matched = matchesFn(currentPath);
    if (!matched) return false;
    routeParams = matched.params
    return true;
  })?.Component ?? DefaultComponent

  return <View routeParams={routeParams} />
}