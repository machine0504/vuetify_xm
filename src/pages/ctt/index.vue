<template>
    <!--       ctt 页面 -->
       <router-view></router-view>
</template>

<script>
    import Vue from 'vue'
    export default {
        name: "ctt-home",
        computed: {
            showBar() {
                return this.$store.state.CTTBar.bar
            },
            barTitle() {
                return this.$store.state.CTTBar.title
            },

        },
        created() {
            // console.log(this.$router)
            console.log("CTT初始", Vue.prototype)
            //数据字典
            this.$http.get("/dictionary/all").then(res => {
                // console.log("dictionary", res)
                let tempSelectList = {};
                for (let dicObj of res) {
                    if (tempSelectList[dicObj.dictype]) {
                        tempSelectList[dicObj.dictype].push(dicObj);
                    } else {
                        tempSelectList[dicObj.dictype] = [];
                        tempSelectList[dicObj.dictype].push(dicObj);
                    }
                }
                console.log("$selectList",tempSelectList);
                Vue.prototype.$selectList = tempSelectList
            });
        },
        methods: {

            goBack() {
                this.$router.go(-1)
            },
            goHome() {
                this.$router.replace('/ctt')
            }
        }

    }
</script>

<style scoped>
    .ctt-bt {
        width: 100% !important;
    }
</style>
