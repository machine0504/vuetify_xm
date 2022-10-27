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
        window.location.href=(window.baseConfig.baseUrl.split('/ii-ui')[0]+'/adi/login/jsp/yth_login.jsp')
    }
}
</script>