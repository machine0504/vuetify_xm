export default function isapp() {
    let cordova = window.cordova;
    //苏服办
    let ua = navigator.userAgent
    if (ua.indexOf('hanweb') != -1) {
        return false
    } else {
        if (cordova) {
            return true;
        } else {
            return false;
        }
    }
}
