<template>
    <div>
        <suxiaodengtab></suxiaodengtab>
    </div>
</template>

<script>
import suxiaodengtab from '@/components/suxiaodengtab/suxiaodengtab.vue'
export default {
    components:{
        suxiaodengtab
    },
    name:'dfqgovlogin',
    mounted(){
         localStorage.setItem('panduandfq',true)
        this.$loading.show()
        this.govLogin(this.$route.query.ticket)
    },
    methods:{
        async govLogin(tiket){
            this.$loading.show()
            this.$http.get('/login/yc/sso/'+tiket+"?type=2").then(res=>{
            this.$loading.show()
            let deviceNo = localStorage.getItem("deviceNo");
            let deviceType = localStorage.getItem("deviceType");
            this.$bit.storage.clear();
            this.$bit.session.clear();
            this.$bit.storage.setItem("deviceNo", deviceNo);
            this.$bit.storage.setItem("deviceType", deviceType);
            this.$bit.storage.setItem("isLogin", true);
            this.$bit.storage.setItem("isToken", res.token);
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken",  res.token);       
              this.$api.getGrInfo().then(async (res) => {
              await this.$loading.show()
              //存到vuex
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              this.$store.commit("userInfo/set", res);
              if (this.$route.query._id) {
                this.userid = res.userid;
                this.$router.push('/govlogintuser');
              } else {
                this.$router.push('/govlogintuser');
                 
              }
            });
         }).catch(async err=>{
            await  this.$loading.hide()
			this.$confirm('登录失败,请重试!',[{text:'取消'}])
	     })
        },
    }
}
</script>
<style lang="scss" scoped>

</style>