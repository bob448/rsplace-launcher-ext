import { setErrorMessage } from "./error.js";
import { getRsplaceUrl } from "./rsplaceUrl.js";

export async function main() {
    let rsplaceLauncherUrl: string;

    try {
        rsplaceLauncherUrl = await getRsplaceUrl();
    } catch (err) {
        setErrorMessage(
            `Error while getting the url of the RSPlace Launcher website: "${err}"`,
        );
        return;
    }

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
