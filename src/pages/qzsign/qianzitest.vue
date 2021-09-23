<template>
    <div class='iframe' v-if='!isLoad'>
        <iframe width="100%" src='http://183.66.171.95:7001/ec-web/vsignLogin' height="100%">

        </iframe>
    </div>
</template>

<script>
export default {
    name:'qianzitest',
    data(){
        return {
            ywbh:'',
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            href:''
        }
    },
    mounted(){
          this.isLoad = true
      document.cookie = "key=value; SameSite=None; Secure"
      this.isLoad = false
       
    },
}
</script>

<style scoped>
 .iframe{
     height:100%;
 }
</style>