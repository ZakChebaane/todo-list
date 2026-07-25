function storageAvailable (type) {
    let storage;
    try {
        storage = window[type];
        const x = "__storage_test__";
        storage.setItem(x, x);
        storage.removeItem(x);
        return true;
    } catch (e) {
        return (
            e instanceof DOMException &&
            e.name === "QuotaExceededError" &&
            // acknowledge QuotaExceededError only if there's something already stored
            storage &&
            storage.length !== 0
        );
    }
}
export function checkForWebStorage () {
    if (storageAvailable("localStorage")) {
        // Yippee! We can use localStorage awesomeness
        console.log("LocalStorage Exists for this browser");
    } else {
        // Too bad, no localStorage for us
        console.log("LocalStorage does not exist for this browser");
    }
}