<template>
    <div class='hz-header'>
        <div @click='goIndex' class='hz-tubiao title-display'>
            <img class='hz-tbtb' src='../../assets/cq/new_login/hzzjjg.svg'>
            <span>汉中市预售资金监管</span>
        </div>
        <div class='right-button'>
            <v-tooltip bottom>
                <template v-slot:activator="{ on, attrs }">
                    <img @click='goIndex' style="margin-right:40px" src='../../assets/hz/hzindex.svg' v-bind="attrs" v-on="on">
                </template>
                <span>返回首页</span>
            </v-tooltip>
            <v-tooltip bottom>
                <template v-slot:activator="{ on, attrs }">
                    <img @click='loginOut' src='../../assets/hz/out.svg' v-on="on" v-bind="attrs">
                </template>
                <span>退出登录</span>
            </v-tooltip>
        </div>
    </div>
</template>

<script>
export default {
    name:"hzheader",
    methods:{
        goIndex(){
            this.$router.replace('/hzindex');  
        },
        gouser(){
            this.$router.replace('/user');  
        },
        loginOut() {
            this.$confirm("确定要退出登录?", [
                {text: "取消",onPress: () => { },},
                {
                    text: "确定",
                    onPress: () => {
                        //清除后台token
                        this.$http.get("/sys/login/logout").then((res) => {
                        let deviceNo = localStorage.getItem("deviceNo");
                        let deviceType = localStorage.getItem("deviceType");
                        let dlzh = localStorage.getItem('dlzh')
                        this.$bit.storage.clear();
                        this.$bit.session.clear();
                        localStorage.setItem('dlzh', dlzh)
                        localStorage.setItem("deviceNo", deviceNo);
                        localStorage.setItem("deviceType", deviceType);
                        this.$router.replace("/login");
                        });
                    },
                },
            ]);
    },
    }
}
</script>

<style lang="scss" scoped>
.hz-header{
    width: 100%;
    height: 100%;
    padding-left: 10px;
    box-sizing: border-box;
    .right-button{
        float: right;
        width: 100px;
        height: 100%;
        display: flex;
        align-items: center;
        img{
            width: 20px;
            height: 20px;
            cursor: pointer;
        }
       
    }
}
.hz-tubiao{
    display: flex;
    align-items: center;
    height: 60px;
    float: left;
    .hz-tbtb{
        width: 44px;
        height: 44px;
    }
    span{
        font-size: 18px;
        font-family: Microsoft YaHei-Regular, Microsoft YaHei;
        font-weight: 400;
        color: #FFFFFF;
        margin-left: 10px;
    }
}
.title-display{
    @media screen and (max-width: 1264px){
        display: none !important;
    }
}

</style>