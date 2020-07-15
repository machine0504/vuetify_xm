<template>
    <component :is="zy + component"
               :component="component"
               :cfg="cfg[component]"
               :zy-name="cfg.name"
               :zy="zy"
               :hddy="cfg.hddy"
               :params="params"
               :ywdl="ywdl"
               :ywxh="ywxh" />
</template>

<script>
    import cfg from './cfg/index'

    export default {
        name: "zy-index",
        components: {...cfg.component},
        data() {
            return {
                store: '__temp__zy',
                cfg: {},
                params: {},
                component: '',
                zyName: '',
                zy: '',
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
            $route(to,from){
                if(from.path.indexOf(`/ctt/zy/${this.zy}/`) === 0 ){
                    if(from.path.replace(`/ctt/zy/${this.zy}/`,'').slice(1).indexOf(this.component.slice(1)) === 0){
                        console.log('forceInit')
                        this.initData()
                    }
                }
            }
        },
        methods: {
            initData(){
                if (this.$route.query.ywxh) {
                    this.ywdl = this.$route.query.ywdl
                    this.ywxh = this.$route.query.ywxh
                } else {
                    console.log(window[this.store])
                    if (window[this.store]) {
                        this.ywdl = window[this.store].ywdl
                        this.ywxh = window[this.store].ywxh
                        this.params = window[this.store].params
                    }
                }

                this.zy = this.$route.params.name
                this.cfg = cfg[this.zy]
                if (this.$route.params.page) {
                    //首字母大写
                    this.component = this.$route.params.page.charAt(0).toUpperCase() + this.$route.params.page.slice(1)
                } else {
                    this.component = 'List'
                    this.updateBarTitle()
                }
            },
            updateBarTitle() {
                let title = this.cfg[this.component].title
                if (!title) {
                    title = this.cfg.name
                } else {
                    if (title instanceof Function) {
                        title = title(this)
                    }
                }
                this.$store.commit('appBar/setTitle', title)
            },
            goTo(page, isRouter, param) {
                console.log('跳转',page,isRouter,param)
                this.params = param
                //判断是否路由跳转
                if (isRouter) {
                    window[this.store] = {
                        ywdl: this.ywdl,
                        ywxh: this.ywxh,
                        params: param,
                    }
                    this.$router.push(`/ctt/zy/${this.zy}/${page}`)
                } else {
                    this.component = page
                }
            }
        }
    }
</script>
