<template>
    <div class='iframe' v-if='!isLoad'>
        <iframe width="100%" :src='this.href' height="100%">

        </iframe>
    </div>
</template>

<script>
export default {
    name:'qianziiframe',
    data(){
        return {
            ywbh:'',
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            href:''
        }
    },
    mounted(){
        //  document.cookie = "key=value; SameSite=None; Secure"
        this.ywbh = this.$route.query.ywbh
        this.$loading.show()
        let isshow = false
        this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh}).then(res=>{
           let qianziArr = res.signUrlData
           qianziArr.forEach(item=>{
               if(item.userNumber == this.grInfo.zjhm){
                   this.href  =  item.signUrl
                   this.isLoad = false
                   isshow =true
               }
           })
         
           if(!isshow){
               this.$message.error('您没有相关业务信息')
               this.$router.repalce('/index')
           }
        })
    },
}
</script>

<style scoped>
 .iframe{
     height:100%;
 }
</style>