<template>
    <v-layout>
        <!--    统一bar -->
        <v-app-bar v-show="showBar" class="white ddd" app>
            <v-toolbar-items v-show="barTitle != '云TT'">
                <v-btn text @click="goBack">返回</v-btn>
            </v-toolbar-items>

            <v-toolbar-title class="ctt-bt headline text-uppercase text-center">{{barTitle}}</v-toolbar-title>
            <v-spacer></v-spacer>
            <v-toolbar-items v-show="barTitle != '云TT'">
                <v-btn text @click="goHome">关闭</v-btn>
            </v-toolbar-items>
        </v-app-bar>
        <!--       ctt 页面 -->
        <v-content>
            <keep-alive>
                <router-view v-if="$route.meta.keepAlive">
                    <!-- 这里的视图组件会被缓存 -->
                </router-view>
            </keep-alive>
            <router-view v-if="!$route.meta.keepAlive"></router-view>
        </v-content>
    </v-layout>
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
            /**
             * 获取登录人员的单位编号等信息
             */
            this.$http.get("/v1/user/getSession").then(res => {
                //个人所属单位编号
                Vue.prototype._app_dwxh = res.dwid ? res.dwid : null; //挂着到vue全局对象上
                //个人所属单位名称
                Vue.prototype._app_dwqch = res.dwinfo ? res.dwinfo.dwqch : null; //挂着到vue全局对象上
                //个人所属单位类别
                Vue.prototype._app_dwlb = res.dwinfo ? res.dwinfo.dwlb : null;
                //个人序号
                Vue.prototype._app_grxh = res.userinfo ? res.userinfo.grxh : null;
                //个人姓名
                Vue.prototype._app_grqch = res.userinfo ? res.userinfo.grqch : null;
            });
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
