import { Suspense, type LazyExoticComponent } from "react";

export function wrap(element: LazyExoticComponent<React.ComponentType<any>>) {
  const Component = element;

  return (
    <Suspense fallback={<p>Loading component</p>}>
      <Component />
    </Suspense>
  );
}