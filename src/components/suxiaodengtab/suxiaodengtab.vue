<template>
    <div class='suxiaodeng'>
        
        <div class='headerttt'>
            <div class='box'>
                <div class='icon' @click='exit'></div>
                <div class='title' @click='exit'>
                    <!-- <div class='one'>
                        <div class='text1'>{{titelObj.titelTextOneitem}}</div>
                        <div class='circle'>
                            <div class='circle-item'></div>
                        </div>
                        <div class='text2'>{{titelObj.titelTextOneitemtwo}}</div>
                    </div> -->
                    <div class='two' v-if='!dfq'>盐城市不动产登记网上“一窗办事”平台
                    <span></span></div>
                      <div class='two' v-else>大丰区不动产登记网上“一窗办事”平台
                    <span></span></div>
                </div>
                <div class='back-button' @click='exit'><div class='img'></div>返回网站首页</div>
                <!-- <div class='right' @click='intext'>操作指南</div> -->
                <div class='right' @click='inuser'>用户中心</div>
                <div class='right' @click='openWeb(3)'>操作指南</div>
                <div class='right' @click='exitLogin'>退出登录</div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name:"suxiaodengtab",
    data(){
        return {
            dfq:JSON.parse(localStorage.getItem('panduandfq'))
        }
    },
    methods:{
       
        exit(){
           let isdfq = localStorage.getItem('panduandfq')
            if(isdfq=='true'){
                this.$router.push('/govlogin?dfq=true');
            }else{
                    this.$router.push('/govlogin');
            }
        },
        intext(){
            this.$router.push('/govlogintext/text')
        },
        inuser(){
            this.$router.push('/govlogintuser')
        },
        openWeb(index){
            this.$router.push({
                path:'/govlogintext/text'
                ,query:{
                    type:index
                }})
        
    },
        exitLogin(){
        if(!localStorage.getItem('isLogin')){
          this.$confirm('请先填写登录信息', [{ text: '确定' }]);
          let isdfq = localStorage.getItem('panduandfq')
            if(isdfq=='true'){
                this.$router.push('/govlogin?dfq=true');
            }else{
                    this.$router.push('/govlogin');
            }
        }else{
            this.$confirm("确定要退出登录", [
        {
          text: "取消",
          onPress: () => {},
        },
        {
          text: "确定",
          onPress: () => {
              console.log(this.$http)
            //清除后台token
            this.$http.get("/sys/login/logout").then((res) => {
              let deviceNo = localStorage.getItem("deviceNo");
              let deviceType = localStorage.getItem("deviceType");
              this.$bit.storage.clear();
              this.$bit.session.clear();
              localStorage.setItem("deviceNo", deviceNo);
              localStorage.setItem("deviceType", deviceType);
              let isdfq = localStorage.getItem('panduandfq')
              if(isdfq){
                this.$router.push('/govlogin?dfq=true');
              }else{
                    this.$router.push('/govlogin');
              }
            });
          },
        },
      ]);
        }
        
      },
    
    }
}
</script>

<style lang="scss"  scoped>
.suxiaodeng{

     .headerttt{
         height: 60px;
         width: 100%;
         background: #1d87d1;
         position:fixed;
         top:0px;
         left:0px;
         z-index:100;
         .box{
             width: 1200px;
             height: 60px;
             padding-top: 10px;
             margin-left: auto;
             margin-right: auto;
             padding-bottom: 10px;
             display: flex;
             align-items: center;
              .icon{
                    width:40px;
                    height: 40px;
                    float: left;
                    background: url('../../assets/govloginlogo.png');
                    background-repeat:no-repeat;
                    background-size:40px 40px;
              }
              .title{
                  width: 700px;
                  height: 40px;
                  float: left;
                  padding-left: 10px;
                  color: #fff;
                  
                  .one{
                      height: 16px;
                      width: 100%;
                      font-size: 14px;
                      line-height: 14px;
                  .text1{
                      float: left;
                      height: 100%;
                      line-height: 16px;
                  }
                  .text2{
                      float: left;
                      height: 100%;
                     line-height: 16px;
                  }
                  .circle{
                      width: 10px;
                      height: 100%;
                      float: left;
                      display: flex;
                      justify-content: center;
                      align-items: center;
                      margin-right: 2px;
                      margin-left: 2px;
                      .circle-item{
                          width: 6px;
                          height: 6px;
                          background:#fff;
                          border-radius: 50%;
                      }
            
                      
                  }
                  }
                  .two{
                     height: 40px;
                      font-size: 24px;
                      line-height: 40px;
                      cursor: pointer;
                       font-weight: 30px;
                      
                  }
              }
              .back-button{
                   height: 26px;
                  box-sizing: border-box;
                  cursor: pointer;
                  width: 127px;
                  line-height: 24px;
                  float: left;
                  border: 1px solid #d6e5f4;
                  border-radius: 5px;
                  text-align: center;
                  font-size: 14px;
                  color: #d6e5f4;
                  position: relative;
                  padding-left: 22px;
                  margin-right: 10px;
                  .img{
                      width: 17px;
                      height: 13px;
                      position: absolute;
                      transform: translate(0,-50%);
                      top: 50%;
                      left: 5px;
                      background: url('../../assets/huitui.png');
                  }
              }
              .right{
                 width: 104px;
                  height: 60px;
                  float: right;
                  line-height: 60px;
                  padding:0 20px;
                  color: #fff;
                  font-size: 14px;
                  cursor: pointer;
                  
              }
              .right:hover{
                background: #1675b8;
              }
         }
     }
     
 }
</style>