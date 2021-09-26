//import ShareCode from '@/pages/share/share.vue';
import ShareCode from './ShareCode.vue';

export default {

    install(Vue) {
        let ShareCodeVue = Vue.extend(ShareCode)
        let shareCodeInit = null;
        let show = (shareConfig, shareContent, shareUrl) => {
            let ShareCodeObj = new ShareCodeVue();
            shareCodeInit = ShareCodeObj.$mount();
            document.body.appendChild(shareCodeInit.$el);
            shareCodeInit.shareConfig = shareConfig;
            shareCodeInit.shareContent = 'bitscan'+shareContent+'?'+shareUrl;
            // shareCodeInit.shareUrl = shareUrl;
        }
        Vue.prototype.$shareCode = {
            show
        }
    }
}
