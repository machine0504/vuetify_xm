<template>
    <component :is="zy + component"
               :component="component"
               :cfg="cfg.data[component]"
               :zy-name="cfg.name"
               :zy="zy"
               :hddy="cfg.hddy"
               :params="params"
               :ywdl="$route.query.ywdl"
               :ywxh="$route.query.ywxh" />
</template>

<script>
    import cfg from './cfg'

    export default {
        name: "zy-index",
        components: {...cfg.component},
        data() {
            return {
                cfg: {},
                params: {},
                component: '',
                zy: '',
            }
        },
        created() {
            this.cfg = cfg[this.$route.params.name]
            this.zy = this.$route.params.name
            if (this.$route.params.page) {
                //首字母大写
                this.component = this.$route.params.page.charAt(0).toUpperCase() + this.$route.params.page.slice(1)
            } else {
                this.component = 'List'
                this.updateBarTitle()
            }
        },
        watch: {
            zy() {
                this.updateBarTitle()
            },
            component(){
                this.updateBarTitle()
            }
        },
        methods: {
            updateBarTitle() {
                let title = this.cfg[this.component].title
                if (!title) {
                    title = this.cfg.name
                }
                this.$store.commit('appBar/setTitle', this.cfg[this.component].title)
            },
            goTo(page, isRouter, param) {
                this.params = param
                //判断是否路由跳转
                if (isRouter) {
                    this.$router.push(`/ctt/zy/${this.zy}/${page}`)
                } else {
                    this.component = page
                }
            },
        }
    }
</script>
