import type { Route } from "./router"

type RouteProps = Route

export default function Route({ path, Component }: RouteProps) {
  
  void path, Component;
  return (
    <div>Route</div>
  )
}
