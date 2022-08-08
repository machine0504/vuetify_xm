<template>
    <v-container class="wrap" fluid>
        <v-icon dark color="#333333" large>mdi-arrow-left</v-icon>
        <span style="dl_text">登录账号</span>
    </v-container>
</template>
<script>
export default {
    data(){
        return{

        }
    },
    created(){

    },
    methods:{

    }
}
</script>
<style lang="scss" scoped>
.wrap{
    width:100%;
    height:100%;
    background: linear-gradient(180deg, #AECEF9 0%, #FFFFFF 100%);
    .dl_text{
        width: 80px;
        height: 28px;
        font-size: 20px;
        font-family: PingFang SC-Regular, PingFang SC;
        font-weight: 400;
        color: #333333;
        line-height: 0px;
    }
}
</style>