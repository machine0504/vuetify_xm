<template>
    <component :is="zy + component"
               :component.sync="component"
               :cfg="cfg[component]"
               :zy-name="cfg.name"
               :zy-path="zy"
               :hddy="cfg.hddy"
               :params.sync="params"
               :ywdl="$route.query.ywdl"
               :ywxh="$route.query.ywxh"></component>
</template>

<script>
    import cfg from './cfg'
    import store from '@/store'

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
            }
        }
    }
</script>
