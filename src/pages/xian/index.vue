<template>
    <!--        页面 -->
       <router-view></router-view>
</template>

<script>
    import Vue from 'vue'
    export default {
        name: "xian-home",
        computed: {
        },
        created() {
            // console.log(this.$router)
            // console.log("不动产初始", Vue.prototype)
        },
        methods: {

            goBack() {
                this.$router.go(-1)
            },
            goHome() {
                this.$router.replace('/xian')
            }
        }

    }
</script>

<style scoped>
    .ctt-bt {
        width: 100% !important;
    }
</style>
