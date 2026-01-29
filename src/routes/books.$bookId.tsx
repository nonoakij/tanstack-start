import { createFileRoute, Outlet } from "@tanstack/solid-router";

export const Route = createFileRoute("/books/$bookId")({
	component: RouteComponent,
});

function RouteComponent() {
	const params = Route.useParams();
	return (
		<div>
			<h1>{params().bookId}の本の詳細</h1>
			<Outlet></Outlet>
		</div>
	);
}
