export const pageStore = {
    set(val){
        window.__ctt_zy_pageStore__ = val
    },
    get(){
        return window.__ctt_zy_pageStore__
    }
}
