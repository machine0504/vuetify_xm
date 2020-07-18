export default function isapp() {
    let cordova = window.cordova;
    if (cordova) {
        return true;
    } else {
        return false;
    }
}
