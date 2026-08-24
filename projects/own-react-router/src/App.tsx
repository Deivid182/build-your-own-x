import { Router, type Route as RouteType } from "./lib/components/router";
import Route from "./lib/components/route";

import { lazy, type ComponentType } from "react";

type RouteParams = Partial<Record<string, string | string[]>>;

type RouteProps = {
  routeParams: RouteParams;
  lang?: string;
};

const withRouteProps = (Component: ComponentType<any>) => {
  const WrappedComponent = ({ routeParams }: RouteProps) => (
    <Component routeParams={routeParams} lang={"en"} />
  );

  return WrappedComponent;
};

const HomePage = withRouteProps(lazy(() => import("./views/home.view")))
const AboutPage = withRouteProps(lazy(() => import("./views/about.view")))
const SearchPage = withRouteProps(lazy(() => import("./views/search.view")))

const routes: RouteType[] = [
  {
    path: "/",
    Component: HomePage
  },
  {
    path: "/:lang/about",
    Component: AboutPage
  },
  {
    path: "/search/:query",
    Component: ({ routeParams }: RouteProps) => <h1>You have searched for {routeParams.query}</h1>
  }
]

export default function App() {
  return (
    <main>
      <Router routes={routes}>
        <Route path="/" Component={HomePage} />
        <Route path="/about" Component={AboutPage} />
        <Route path="/search/:query" Component={SearchPage} />
      </Router>
    </main>
  )
}