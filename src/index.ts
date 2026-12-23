const rsplaceLauncherUrl = "https://rsplace-launcher.vercel.app";

const allowedUrlPattern = new URLPattern({
    baseURL: "roblox.com",
    pathname: "/games/(\\d(\\/.*)?)",
});

if (allowedUrlPattern.test(location)) {
    location.href = new URL(location.pathname, rsplaceLauncherUrl).toString();
}

close(); // close the popup
