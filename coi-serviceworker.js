/* Supply the isolation headers needed by the threaded Godot 4.2 Web build on Pages. */
if (typeof window === "undefined") {
    self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
    self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

    self.addEventListener("fetch", (event) => {
        const request = event.request;
        if (new URL(request.url).origin !== self.location.origin ||
            (request.cache === "only-if-cached" && request.mode !== "same-origin")) {
            return;
        }

        event.respondWith(fetch(request, { cache: "no-cache" }).then((response) => {
            if (response.status === 0) {
                return response;
            }

            const headers = new Headers(response.headers);
            headers.set("Cross-Origin-Opener-Policy", "same-origin");
            headers.set("Cross-Origin-Embedder-Policy", "require-corp");
            return new Response(response.body, {
                status: response.status,
                statusText: response.statusText,
                headers,
            });
        }));
    });
} else if (!window.crossOriginIsolated && "serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("controllerchange", () => window.location.reload(), { once: true });
    navigator.serviceWorker.register("./coi-serviceworker.js").catch(console.error);
}
