const rsplaceUrlLocation =
    "https://raw.githubusercontent.com/bob448/rsplace-launcher/refs/heads/main/extension-constants/url";

export async function getRsplaceUrl(): Promise<string> {
    const response = await fetch(rsplaceUrlLocation);

    if (!response.ok)
        throw new Error(
            `Response was not ok: \
Status ${response.status}, \
Status Text: "${response.statusText}"`,
        );

    return await response.text();
}
