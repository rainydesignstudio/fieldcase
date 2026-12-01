
const mount = document.getElementById("epic-guide-mount");
const configurations = JSON.parse(document.getElementById("epic-guide-data").textContent);
const request = new URLSearchParams(location.search);
const selected = Object.hasOwn(configurations, request.get("config")) ? configurations[request.get("config")] : configurations.example;
try {
    mountEpicGuide(mount, selected, { embedded: configurations.embedded === true,
        nativeSubmit: configurations.embedded === true, locale: request.get("lang") || undefined,
        appearance: request.get("appearance"), motion: request.get("motion") !== "off" });
} catch (error) {
    const warning = document.createElement("p");
    warning.setAttribute("role", "alert");
    warning.textContent = error instanceof Error ? error.message : "Epic Guide could not start.";
    mount.replaceChildren(warning);
}
