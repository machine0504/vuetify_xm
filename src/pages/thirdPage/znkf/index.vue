<template>
    <div></div>
</template>
<script>
export default {
    data(){
        return{

        }
    },
    created(){
        this.$loading.show()
        if(this.$bit.deviceType=='PC'){
            window.open('http://jiyuan.bit-service.com:8002/www/index.html#/setremainderchat')
            this.$router.replace('/index')
        }else{
            window.location.href='http://jiyuan.bit-service.com:8002/www/index.html#/setremainderchat'
        }
    }
}
</script>