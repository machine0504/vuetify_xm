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
            window.open(window.baseConfig.baseUrl.split('/ii-ui')[0]+'/adi/login/jsp/yth_login.jsp')
            this.$router.replace('/index')
        }else{
            window.location.href=(window.baseConfig.baseUrl.split('/ii-ui')[0]+'/adi/login/jsp/yth_login.jsp')
        }
    }
}
</script>