<template>
    <div class='iframe' v-if='!isLoad'>
        <iframe width="100%" src='https://paasdevelop.isigning.cn/s/s/8TSPLC' height="100%">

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
        this.ywbh = this.$route.query.ywbh
        this.$loading.show()
        let isshow = false
        this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh}).then(res=>{
           let obj = res.signUrlData
           for(let key in obj){
               if( key==this.grInfo.zjhm){
                   this.href  =  obj[key]
                   this.isLoad = false
                   isshow =true
               }
           }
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