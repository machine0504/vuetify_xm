<template>
    <div class='flex'>
        <div class='header'>
            <div class='box'>
                <div class='icon'></div>
                <div class='title'>
                    <div class='one'>
                        <div class='text1'>{{titelObj.titelTextOneitem}}</div>
                        <div class='circle'>
                            <div class='circle-item'></div>
                        </div>
                        <div class='text2'>{{titelObj.titelTextOneitemtwo}}</div>
                    </div>
                    <div class='two'>盐城市不动产一体化交易中心</div>
                </div>
                <div class='back-button'><div class='img'></div>返回网站首页</div>
                <div class='right'>操作指南</div>
                <div class='right'>用户中心</div>
            </div>
        </div>
        <div class='biaoji'>
            <div class='house'></div>
            <div class='biaoji-two'>当前位子:</div>
            <div class='biaoji-three'>首页</div>
            <div class='icon'>
                <v-icon >mdi-greater-than</v-icon>
            </div>
        </div>
        <div class='info'></div>
    </div>
</template>

<script>
export default {
    name:"govlogintext",
    data(){
        return{
             titelObj:{
                titelTextOneitem:'线上苏小登',
               titelTextOneitemtwo:'盐城诚E登',
                titelTextTwo:'盐城市不动产登记、交易、纳税一体化平台',
            },
        }
    }
}
</script>

<style lang="scss" scoped>
 .flex{
     width: 100%;
     display: flex;
     flex-direction:column;
     height: 100%;
     overflow: hidden;
     .header{
         height: 60px;
         width: 100%;
         background: #4A9fda;
         
         .box{
             width: 1200px;
             height: 60px;
             padding-top: 10px;
             margin-left: auto;
             margin-right: auto;
              padding-bottom: 10px;
              .icon{
                   width:40px;
              height: 40px;
              float: left;
              background: url('../../assets/govloginlogo.png');
              background-repeat:no-repeat;
                  background-size:40px 40px;
              }
              .title{
                  width: 800px;
                  height: 40px;
                  float: left;
                  padding-left: 10px;
                  color: #d6e5f4;
                  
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
                          background:#d6e5f4;
                          border-radius: 50%;
                      }
            
                      
                  }
                  }
                  .two{
                      height: 24px;
                      font-size: 20px;
                      line-height: 20px;
                      
                  }
              }
              .back-button{
                  height: 26px;
                  box-sizing: border-box;
                  
                  width: 127px;
                  line-height: 24px;
                  float: left;
                  margin-top: 7px;
                  border: 1px solid #d6e5f4;
                  border-radius: 5px;
                  text-align: center;
                  font-size: 14px;
                     color: #d6e5f4;
                  position: relative;
                  padding-left: 22px;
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
                  height: 40px;
                  float: right;
                  line-height: 40px;
                  padding:0 20px;
                  color: #d6e5f4;
                  font-size: 14px;
              }
         }
     }
     .biaoji{
         height: 40px;
         width: 1200px;
         margin-left: auto;
         margin-right: auto;
        
         .house{
             margin-top: 12px;
             width: 16px;
             height: 16px;
              background: url('../../assets/house.png');
              margin-right: 8px;
               float: left;
         }
         .biaoji-two{
             width: 70px;
             height: 40px;
             line-height: 40px;
             float: left;
             color: #999;
             font-size: 14px;
         }
         .biaoji-three{
             height: 40px;
             font-size: 14px;
              float: left;
               line-height: 40px;
                color: #999;
             font-size: 14px;
         }
         .icon{
             float: left;
             font-size: 4px !important;
            height: 40px;
            line-height: 38px;
            width: 26px;
            text-align: center;
            .v-icon{
                font-size: 4px !important;
            }

         }
     }
     .info{
         height: 440px;
         width: 1200px;
         margin-left: auto;
         margin-right: auto;
         background: chocolate;
     }
 }
</style>