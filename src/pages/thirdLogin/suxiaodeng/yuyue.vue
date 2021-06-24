<template>
    <div class='content'>
      <div class='table'>
          <div class='title'>不动产登记簿查询纪录</div>
          <div class='info-first'>
            <div class='first-left'>不动产基本信息</div>
            <div class='first-right'>查询编号:202106241510003</div>
          </div>
          <div class='content-first'>
            <div class='item'>
               <div class='item-box-one'>土地坐落</div>
            </div>
            <div class='item-two'>
              <div class='item-box-one'>不动产单元号</div>
              <div class='item-box-two'>450101450002GB00740W00000000</div>
              <div class='item-box-one'>不动产类型</div>
              <div class='item-box-three'>不动产类型</div>
            </div>
            <div class='item-three'>
              <div class='item-box-one'>不动产面积</div>
              <div class='item-box-two'>100m</div>
              <div class='item-box-one'>不动产用途</div>
              <div class='item-box-three'>不动产类型</div>
            </div>
            <div class='item-three'>
              <div class='item-box-one'>权力类型</div>
              <div class='item-box-two'>100m</div>
              <div class='item-box-one'>权力性质</div>
              <div class='item-box-three'>不动产类型</div>
            </div>
            <div class='item' style='border-top:0px'>
               <div class='item-box-one'>土地使用期限</div>
            </div>
          </div>
      </div>
    </div>
</template>

<script>
export default {
    name:'yuyue'
}
</script>

<style lang="scss" scoped>
.content{
    height:500px;
    width:100%;
  
    .table{
        width:800px;
        margin-left:auto;
        margin-right:auto;
        padding-top:20px;
        
        .title{
            width:100%;
            height:60px;
            font-size:20px;
            text-align:center;
            line-height:60px;
            font-weight:bold;
            margin-bottom:20px;
        }
        .info-first{
            height:30px;
            width:100%;
            line-height:30px;
             
            .first-left{
                float:left;
                height:30px;
                 line-height:30px;
                 text-align:left;
                 font-weight:bold;
                 font-size:18px;
                 padding-left:5px;
            }
            .first-right{
                float:right;
                height:30px;
                 line-height:30px;
                 text-align:right;
                  font-weight:bold;
                 font-size:18px;
                 padding-right:5px;
            }

        }
        .item{
            
            width:100%;
            border:1px solid #000;
            .item-box-one{
                width:25%;
                height:20px;
                border-right:1px solid #000;
                text-align:center;
                font-size:16px;
                line-height:20px;
                font-weight:bold;
            }
        }
        .item-two{
            
            width:100%;
            border-bottom:1px solid #000;
            border-left:1px solid #000;
            border-right:1px solid #000;
           height:40px;
            .item-box-one{
                width:25%;
                height:40px;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:40px;
                font-weight:bold;
                float:left;
            }
            .item-box-two{
                width:25%;
                height:40px;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:20px;
                  float:left;
                  text-align:left;
                  padding-left:5px;
                  word-wrap:break-word;
                 
                  box-sizing:border-box;
            }
            .item-box-three{
                width:25%;
                height:40px;
                
                text-align:center;
                font-size:14px;
                line-height:40px;
                  float:left;
                  text-align:left;
                  box-sizing:border-box;
                  padding-left:5px;
            }
        }
        .item-three{
            
            width:100%;
            border-bottom:1px solid #000;
            border-left:1px solid #000;
            border-right:1px solid #000;
           height:20px;
            .item-box-one{
                width:25%;
                height:20px;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:20px;
                font-weight:bold;
                float:left;
            }
            .item-box-two{
                width:25%;
                height:20px;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:20px;
                  float:left;
                  text-align:left;
                  padding-left:5px;
                  word-wrap:break-word;

            }
            .item-box-three{
                width:25%;
                height:20px;
                
                text-align:center;
                font-size:14px;
                line-height:20px;
                  float:left;
                  text-align:left;
                  box-sizing:border-box;
                  padding-left:5px;
            }
        }
    }
    
}

</style>