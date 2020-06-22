export default function isSystem(){
    // var isWeixin=/micromessenger/i.test(navigator.userAgent);
    // var isQq=/QQ/i.test(navigator.userAgent);
    var isAndroid=/Android/i.test(navigator.userAgent);
    var isPhone=/iphone/i.test(navigator.userAgent);
    var isPcWindow=/window/i.test(navigator.userAgent);
    var isPcMac=/mac/i.test(navigator.userAgent);
    console.log('sdf',isAndroid)
    console.log('sdg',isPcMac)
    console.log('edg',isPcWindow)
    if(isPcWindow||isPcMac){
        return false
    }
    else if(isAndroid||isPhone){
        return true
    }
}