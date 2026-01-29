import { createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/books/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<h1>書籍一覧</h1>
		</div>
	);
}
