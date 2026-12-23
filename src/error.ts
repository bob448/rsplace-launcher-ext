export function setErrorMessage(msg: string) {
    let errorElement = document.querySelector("#error-message");

    if (errorElement) errorElement.textContent = msg;
}
