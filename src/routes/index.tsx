import { createFileRoute } from "@tanstack/react-router";
import { Conversation } from "../components/concierge/Conversation.tsx";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aza Fashions — Shopping Assistant" },
      {
        name: "description",
        content:
          "A chat assistant for Aza Fashions shopping recommendations and order support.",
      },
      { property: "og:title", content: "Aza Fashions — Shopping Assistant" },
      {
        property: "og:description",
        content:
          "Aza Fashions shopping recommendations and order support.",
      },
    ],
  }),
});

function Index() {
  return <Conversation />;
}
