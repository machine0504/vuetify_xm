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
        //存入缓存中 以便调用插件时和我的盐城区分
        await this.$bit.storage.setItem('isJSZW', true);
        await this.initUser()
    },
    methods:{
        /*eslint-disable*/
        initUser(){
            lightAppJssdk.user.getTicket({
                success: (data)=> {
                    alert('1'+data)
                    if(data == '未登录') {
                        this.openUserLogin();
                    } else {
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
                    alert('2'+data)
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
        verifyTicket(ticket){
            //后台接口提供

            // var data = {
            //     key: '7dd12acd7af24218bf1111b50db83714',
            //     secret: 'ec789fcae9fed18abbf7824e955f0f44',
            //     ticket: ticket
            // };
            // lightAppJssdk.request.request({
            //     url: "http://www.jszwfw.gov.cn/jmopen/interfaces/UserAuth/verifyTicket.do",
            //     data: data,
            //     header: '',
            //     success: function(data) {
            //         alert(JSON.stringify(data));
            //         if(data.result == "true") {
            //             verifyToken(data.token);
            //         } else {
            //             alert(data.errormsg);
            //         }
            //     },
            //     fail: function(data) {
            //         alert("获取令牌失败");
            //     }
            // });
        },
        verifyToken(){
            //后台接口提供

            // console.log(token)
            // var data = {
            //     key: '7dd12acd7af24218bf1111b50db83714',
            //     secret: 'ec789fcae9fed18abbf7824e955f0f44',
            //     token: token
            // };
            // lightAppJssdk.request.request({
            //     url: "http://www.jszwfw.gov.cn/jmopen/interfaces/UserAuth/verifyToken.do",
            //     data: data,
            //     header: '',
            //     success: function(data) {
            //         alert(JSON.stringify(data));
            //         if(data.result == "true") {
            //             var userdetail = data.userdetail;
            //             var user = JSON.parse(userdetail);
            //             var name = user.name;
            //             var cardid = user.cardid;
            //             var mobile = user.mobile;
            //             document.getElementById("name").innerText = name;
            //             document.getElementById("cardid").innerText = cardid;
            //             document.getElementById("mobile").innerText = mobile;
            //             document.getElementById("userinfo").innerText = JSON.stringify(data);
            //         } else {
            //             alert("获取用户信息失败");
            //         }

            //     },
            //     fail: function(data) {
            //         alert("获取用户信息失败");
            //     }
            // });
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