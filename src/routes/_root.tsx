import { createRootRoute, Outlet } from "@tanstack/react-router";

const rootRoute = createRootRoute({
    component: RootComponent,
    notFoundComponent: NotFoundComponent
})

function RootComponent() {
    return <Outlet />
}

function NotFoundComponent() {
    return <p>No Paige</p>
}