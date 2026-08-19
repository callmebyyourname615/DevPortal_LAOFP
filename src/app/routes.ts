import { createBrowserRouter } from "react-router";
import { Shell } from "./components/Shell";
import { DashboardPage } from "./pages/DashboardPage";
import { ApiCatalogPage } from "./pages/ApiCatalogPage";
import { ApiEndpointPage } from "./pages/ApiEndpointPage";
import { ApiExplorerPage } from "./pages/ApiExplorerPage";
import { SandboxPage } from "./pages/SandboxPage";
import { CredentialsPage } from "./pages/CredentialsPage";
import { WebhooksPage } from "./pages/WebhooksPage";
import { LogsPage } from "./pages/LogsPage";
import { LogDetailPage } from "./pages/LogDetailPage";
import { DocumentationPage } from "./pages/DocumentationPage";
import { SupportPage } from "./pages/SupportPage";
import { StatusPage } from "./pages/StatusPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Shell,
    children: [
      { index: true, Component: DashboardPage },
      { path: "dashboard", Component: DashboardPage },
      { path: "api-catalog", Component: ApiCatalogPage },
      { path: "api-catalog/:product", Component: ApiCatalogPage },
      { path: "api-catalog/:product/:endpoint", Component: ApiEndpointPage },
      { path: "api-explorer", Component: ApiExplorerPage },
      { path: "sandbox", Component: SandboxPage },
      { path: "sandbox/scenarios", Component: SandboxPage },
      { path: "credentials", Component: CredentialsPage },
      { path: "credentials/oauth", Component: CredentialsPage },
      { path: "credentials/api-keys", Component: CredentialsPage },
      { path: "credentials/certificates", Component: CredentialsPage },
      { path: "webhooks", Component: WebhooksPage },
      { path: "webhooks/events", Component: WebhooksPage },
      { path: "webhooks/deliveries", Component: WebhooksPage },
      { path: "logs", Component: LogsPage },
      { path: "logs/:id", Component: LogDetailPage },
      { path: "documentation", Component: DocumentationPage },
      { path: "support", Component: SupportPage },
      { path: "status", Component: StatusPage },
    ],
  },
]);
