<template>
    <div class='hz-header'>
        <div @click='goIndex' class='hz-tubiao'>
            <img class='hz-tbtb' src='../../assets/cq/new_login/hzzjjg.svg'>
            <span>汉中市预售资金监管</span>
        </div>
    </div>
</template>

<script>
export default {
    name:"hzheader",
    methods:{
        goIndex(){
            this.$router.replace('/index');  
        }
    }
}
</script>

<style lang="scss" scoped>
.hz-header{
    width: 100%;
    height: 100%;
    padding-left: 10px;
    box-sizing: border-box;
}
.hz-tubiao{
    display: flex;
    align-items: center;
    height: 60px;
    .hz-tbtb{
        width: 40px;
        height: 40px;
    }
    span{
        font-size: 16px;
        font-family: Microsoft YaHei-Regular, Microsoft YaHei;
        font-weight: 400;
       color: #FFFFFF;
        margin-left: 10px;
    }
}
</style>