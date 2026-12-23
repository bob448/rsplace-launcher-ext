import { getRsplaceUrl } from "./rsplaceUrl.js";

export async function main() {
    const rsplaceLauncherUrl = await getRsplaceUrl();

    const [tab] = await chrome.tabs.query({
        active: true,
        lastFocusedWindow: true,
    });

    if (tab && tab.url && tab.id) {
        const tabUrl = new URL(tab.url);

        if (
            tabUrl.hostname == "www.roblox.com" ||
            tabUrl.hostname == "roblox.com"
        ) {
            const newUrl = new URL(
                `${tabUrl.pathname}?errorBack=${encodeURI(tab.url)}`,
                rsplaceLauncherUrl,
            );

            chrome.tabs.update(tab.id, {
                url: newUrl.toString(),
            });
        }
    }

    close(); // close the popup
}
