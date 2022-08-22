<template>
    <div></div>
</template>

<script>
export default {
    name:'third-login-ykb-pc',
    data(){
        return{
            token:''
        }
    },
    async created(){
        this.$bit.storage.clear()
        this.$bit.session.clear()
        this.$store.commit('isLogin', false)
        if(this.$route.query.token){
            this.token=this.$route.query.token
            await this.ykbLogin()
        }else{
            this.$confirm('token信息不存在!.014MDX',[
                {
                    text:'知道了',
                    onPress:()=>{
                        this.$router.push('/login')
                    }
                }
            ])
        }
    },
    methods:{
        async ykbLogin(){
            await this.$bit.storage.setItem('isLogin', true)
            await this.$bit.storage.setItem('isToken', this.token)
            await this.$bit.storage.setItem('_fromLogin','/third-login-ykb-pc' + this.$bit.transformObjToUrl(this.$route.query))
            await this.$store.commit('isLogin', true)
            //存到vuex
            await this.$api.getGrInfo().then(async (res) => {
                res.userinfo.dqdwlb = res.dqdwlb[0].dwlb
                await this.$store.commit('userInfo/set', res)
                await this.$bit.router.replace('/index');
            })
        }
    }
}
</script>