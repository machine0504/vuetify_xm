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

    export default {
        name: "zy-index",
        components: {...cfg.component},
        data() {
            return {
                allComponents: cfg.component,
                store: '__temp__zy',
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
            initData() {
                if (this.$route.query.ywxh) {
                    this.ywdl = this.$route.query.ywdl
                    this.ywxh = this.$route.query.ywxh
                } else {
                    if (window[this.store]) {
                        this.ywdl = window[this.store].ywdl
                        this.ywxh = window[this.store].ywxh
                        this.params = window[this.store].params
                    }
                }

                this.zy = this.$route.params.name
                this.cfg = cfg[this.zy]
                this.hddy = this.cfg.hddy
                this.zyName = this.cfg.name
                if (this.$route.params.page) {
                    //首字母大写
                    this.component = this.$route.params.page.charAt(0).toUpperCase() + this.$route.params.page.slice(1)
                } else {
                    this.component = 'List'
                }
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
            goTo(page, isRouter, param) {
                console.log('跳转', page, isRouter, param)
                //判断是否路由跳转
                if (isRouter) {
                    window[this.store] = {
                        ywdl: this.ywdl,
                        ywxh: this.ywxh,
                        params: param,
                    }
                    console.log(window[this.store])
                    this.$router.push(`/ctt/zy/${this.zy}/${page}`)
                } else {
                    this.params = param
                    this.component = page
                }
            }
        }
    }
</script>
