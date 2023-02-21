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
            window.open('http://60.173.22.133:8080/cadastralmap/')
            this.$router.replace('/index')
        }else{
            window.location.href='http://60.173.22.133:8080/cadastralmap/'
        }
    }
}
</script>