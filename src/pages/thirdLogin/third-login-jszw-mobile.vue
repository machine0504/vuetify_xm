<template>
    <div></div>
</template>
<script>
export default {
    data(){
        return{
            
        }
    },
    async created(){
        //江苏政务APP-苏服办 对接
        await this.initUser()
    },
    methods:{
        /*eslint-disable*/
        initUser(){
            lightAppJssdk.user.getTicket({
                success: (data)=> {
                    console.log(1,data)
                    if(data == '未登录') {
                        this.openUserLogin();
                    } else {
                       console.log(11111)
                        var obj = JSON.parse(data);
                        this.verifyTicket(obj.ticket);
                    }
                },
                fail: (data)=> {
                    this.$confirm('获取ticket失败!',[{
                        text:'知道了',
                        onPress:()=>{
                            this.closeWindow()
                        }
                    }])
                }
            });
        },
        openUserLogin(){
            lightAppJssdk.user.loginapp({
                success: (data)=> {
                    if(data == '未登录') {
                        this.closeWindow();
                    } else {
                        var obj = JSON.parse(data);
                        this.verifyTicket(obj.ticket);
                    }
                },
                fail: (data)=> {
                    this.closeWindow();
                }
            });
        },
        async verifyTicket(ticket){
            console.log(22222)
            console.log(2,ticket)
            //后台接口提供
            await this.$http.get(`/login/ycsfb/loginWithTicket?tick=${ticket}`).then(async res=>{
                let deviceNo = localStorage.getItem('deviceNo');
                let deviceType = localStorage.getItem('deviceType');
                await this.$bit.storage.clear();
                await this.$bit.session.clear();
                if(window.cordova){
                    window.cordova=null
                }
                await this.$bit.storage.setItem('deviceNo', deviceNo);
                await this.$bit.storage.setItem('deviceType', deviceType);
                await this.$bit.storage.setItem('isLogin', true);
                await this.$bit.storage.setItem('isToken', res.token);
                await this.$bit.storage.setItem('sfbtoken', res.sfbtoken);
                let isLogin = Boolean(localStorage['isLogin']);
                this.$store.commit('isLogin', isLogin);
                this.$store.commit('isToken', res.token);
                //获取用户信息
                this.$loading.show()
                await this.$api.getGrInfo().then(async res => {
                    //存到vuex
                    res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
                    await this.$store.commit('userInfo/set', res);
                    console.log(33333)
                    this.$router.replace('/index');
                });
            })
        },
        closeWindow(){
            lightAppJssdk.navigation.close({
                success: (data)=> {},
                fail: (data)=> {}
            });
        }

    }
}
</script>