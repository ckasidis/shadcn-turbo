import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return <h1>Hello from TanStack Start สวัสดี</h1>;
}
