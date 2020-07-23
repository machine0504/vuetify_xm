<template>
    <div>
        <div v-for="(value,key) in allComponents"
             :key="key">
            <component
                    v-if="key === zy + component"
                    :is="zy + component"
                    :component="component"
                    :cfg="cfg[component]"
                    :zy-name="zyName"
                    :zy="zy"
                    :hddy="hddy"
                    :params="params"
                    :ywdl="ywdl"
                    :ywxh="ywxh" />
        </div>
    </div>
</template>

<script>
    import cfg from './cfg/index'
    import {pageStore} from '@/pages/ctt/ziyuan/views/cfg/store'

    export default {
        name: "zy-index",
        components: {...cfg.component},
        data() {
            return {
                allComponents: cfg.component,
                back: null,
                cfg: {},
                params: {},
                component: '',
                zyName: '',
                zy: '',
                hddy: '',
                ywdl: '',
                ywxh: '',
            }
        },
        mounted() {
            this.initData()
        },
        watch: {
            zy() {
                this.updateBarTitle()
            },
            component() {
                this.updateBarTitle()
            },
            $route(to, from) {
                if (to.path.indexOf(`/ctt/zy/${this.zy}/`) === 0) {
                    if (to.path.replace(`/ctt/zy/${this.zy}/`, '').slice(1).indexOf(this.component.slice(1)) === -1) {
                        this.initData()
                    }
                }
            }
        },
        methods: {
            upperFirstChar(str) {
                if (str && str.length) {
                    return str.charAt(0).toUpperCase() + str.slice(1)
                }
                return str
            },
            initData() {
                if (this.$route.query.ywxh) {
                    this.ywdl = this.$route.query.ywdl
                    this.ywxh = this.$route.query.ywxh
                } else {
                    let storeValue = pageStore.get()
                    if (storeValue) {
                        this.ywdl = storeValue.ywdl
                        this.ywxh = storeValue.ywxh
                        this.params = storeValue.params
                        this.back = storeValue.back
                    }
                }

                this.zy = this.$route.params.name
                this.cfg = cfg[this.zy]
                this.hddy = this.cfg.hddy
                this.zyName = this.cfg.name
                console.log('back', this.back, this.cfg.pageBack, this.cfg)

                let page
                if (this.$route.params.page) {
                    //首字母大写
                    page = this.upperFirstChar(this.$route.params.page)
                } else {
                    page = 'List'
                }
                //如果是详情返回，怎跳转相关页面
                if ( page === 'List' && this.back) {
                    page = this.upperFirstChar(this.back)
                    this.back = null
                }
                this.component = page


                this.updateBarTitle()
            },
            updateBarTitle() {
                let title = this.cfg[this.component].title
                if (!title) {
                    title = this.zyName
                } else {
                    if (title instanceof Function) {
                        title = title(this)
                    }
                }
                this.$store.commit('appBar/setTitle', title)
            },
            goTo(page, isRouter, param, back) {
                console.log('跳转', page, isRouter, param)
                //判断是否路由跳转
                if (isRouter) {
                    pageStore.set({
                        ywdl: this.ywdl,
                        ywxh: this.ywxh,
                        params: param,
                        back: back,
                    })

                    this.$router.push(`/ctt/zy/${this.zy}/${page}`)
                } else {
                    this.params = param
                    this.component = page
                }
            }
        }
    }
</script>
