import BitSelect from './bit-select.vue';
import BitSelect2 from './bit-select.vue';

export default {
    install(Vue) {
        Vue.component('bit-select',BitSelect);
        Vue.component('bit-select-2',BitSelect2);
    }
}
