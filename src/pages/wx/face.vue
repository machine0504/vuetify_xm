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
        if(this.$route.query.face_token){
            window.location.href=`https://www.fangwinwin.com.cn/faceid/lite/do?token=${this.$route.query.face_token}`
        }else{
            this.$confirm('缺少参数face_token!',[{
                text:'知道了'
            }])
        }
    }
}
</script>