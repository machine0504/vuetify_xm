<template>
    <div></div>
</template>

<script>
import { http_noLoadingAndErrorMsg } from '../../common/http';
export default {
    name:'third-login-cq-pc',
    async mounted(){
        this.$loading.show()
        let token = this.$route.query.token
        let dz = this.$route.query.dz
        console.log(dz)
        let deviceNo = localStorage.getItem('deviceNo');
        let deviceType = localStorage.getItem('deviceType');
        await this.$bit.storage.clear();
        await this.$bit.session.clear();
        await this.$bit.storage.setItem('deviceNo', deviceNo);
        await this.$bit.storage.setItem('deviceType', deviceType);
        await this.$bit.storage.setItem('isLogin', true);
        await this.$bit.storage.setItem('isToken', token);
        let isLogin = Boolean(localStorage['isLogin']);
        this.$store.commit('isLogin', isLogin);
        this.$store.commit('isToken',token);
        //依据本地配置参数，跳转不同首页
        //登陆之后 有目标路由就跳往目标路由
        //获取用户信息
        this.$loading.show()
        try{
            await http_noLoadingAndErrorMsg.get('/v1/user/getSession').then(async res => {
                //存到vuex
                res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
                await this.$store.commit('userInfo/set', res);
                if(dz!=''&&dz!=undefined&&dz!=null){
                    if(dz =='list_clf_gr_fb'){
                        this.$router.replace('/list_clf_gr_fb?ywxh=80033');
                    }else{
                        this.$router.replace('/'+dz);
                    }
                }else{
                    this.$router.replace('/list_clf_gr_fb?ywxh=80033');
                }
               
                
                
            });
        }catch(e){
            this.$confirm('您的登录令牌有误', [
					{
						text: '知道了'
					}
				]);
            this.$loading.hide()
        }
        
    },
}
</script>