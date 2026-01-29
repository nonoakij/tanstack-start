import { createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/books/$bookId/price")({
	component: RouteComponent,
});

function RouteComponent() {
	return <div>100万円</div>;
}
