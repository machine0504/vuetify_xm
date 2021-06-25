<template>
    <div class='content'>
      <div class='table'>
          <div class='title'>不动产登记簿查询记录</div>

          <div class='info-first'>
            <div class='first-left'>不动产基本信息</div>
            <div class='first-right'>查询编号:202106241510003</div>
          </div>
          <div class='content-first'>
            <div class='item'>
               <div class='item-box-one'>土地坐落</div>
               <div class='item-box-twot'>{{houseData.yd_f.zl!=''&&houseData.yd_f.zl?houseData.yd_f.zl:'/'}}</div>
            </div>
            <div class='item-two'>
              <div class='item-box-one'>不动产单元号</div>
              <div class='item-box-two' >
              <span v-if="houseData.yd_f.zhlist[0].hlist[0].hdjdydm!=''">
                {{houseData.yd_f.zhlist[0].hlist[0].hdjdydm!=''&&houseData.yd_f.zhlist[0].hlist[0].hdjdydm?houseData.yd_f.zhlist[0].hlist[0].hdjdydm:'/'}}
                </span>
              <span v-else>/</span>
              </div>
              <div class='item-box-one'>不动产类型</div>
              <div class='item-box-three'>/</div>
            </div>
            <div class='item-three'>
              <div class='item-box-one'>不动产面积</div>
              <div class='item-box-two'>
                {{houseData.yd_f.zhlist[0].hlist[0].jzmj!=''&&houseData.yd_f.zhlist[0].hlist[0].jzmj?houseData.yd_f.zhlist[0].hlist[0].jzmj:'/'}}
              </div>
              <div class='item-box-one'>不动产用途</div>
              <div class='item-box-three'>{{houseData.yd_f.zhlist[0].hlist[0].ghyt}}</div>
            </div>
            <div class='item-three-two'>
              <div class='item-box-one'>权利类型</div>
              <div class='item-box-two'>{{houseData.yd_ql.syq[0].qllx}}</div>
              <div class='item-box-one'>权利性质</div>
              <div class='item-box-two' style='line-height:40px;border-right:0px'>{{houseData.yd_ql.syq[0].qlxz}}</div>
            </div>
            <div class='item' style='border-top:0px'>
               <div class='item-box-one'>土地使用期限</div>
               <div class='item-box-two'>
                 {{houseData.yd_ql.syq[0].qlqsrq&&houseData.yd_ql.syq[0].qlqsrq!=''?houseData.yd_ql.syq[0].qlqsrq:'/'}}
                 至
                 {{houseData.yd_ql.syq[0].qljsrq&&houseData.yd_ql.syq[0].qljsrq!=''?houseData.yd_ql.syq[0].qljsrq:'/'}}</div>
            </div>
          </div>

          <div class='info-second' style='margin-top:30px'>
            <div class='info-first'>
            <div class='first-left'>权利信息</div>
            </div>
            <div class='item-box-four'>
               <div class='item-four-one'>权证号</div>
                <div class='item-four-one'>权利人</div>
                <div class='item-four-one'>共有方式</div>
                <div class='item-four-two'>共有比例</div>
                <div class='item-four-one' style='border-right:0px'>登簿日期</div>
            </div>
            <div class='item-box-five' v-for='item in houseData.yd_ql.syq' :key='item'>
                <div class='item-four-one'>{{item.djywzmzshm!=''&&item.djywzmzshm?item.djywzmzshm:'/'}}</div>
                <div class='item-four-one item-four-one-line'>{{item.grqch!=''&&item.grqch?item.grqch:'/'}}</div>
                <div class='item-four-one item-four-one-line'>{{item.gyqk!=''&&item.gyqk?item.gyqk:'/'}}</div>
                <div class='item-four-two '>{{item.gyfe!=''&&item.gyfe?item.gyfe:'/'}}</div>
                <div class='item-four-one item-four-one-line' style='border-right:0px'>
                {{houseData.businessinfo.fdcq_djsj!=''&&houseData.businessinfo.fdcq_djsj!=null?houseData.businessinfo.fdcq_djsj:'/'}}
                </div>
            </div>
             <div class='item-box-four'  style='border-top:0px'>
               <div class='item-four-one'>附记</div>
                
            </div>
          </div>

          <div class='info-third' style='margin-top:30px'>
            <div class='info-first'>
              <div class='first-left'>他项权利信息</div>
            </div>
            <div class='item-box-six'>
              <div class='item-six-one'><span  class='font-style'>不动产权证明号</span></div>
              <div class='item-six-one'><span  class='font-style'>他项权人</span></div>
              <div class='item-six-one width-two'><span  class='font-style'>抵押面积<br>(平方米)</span></div>
              <div class='item-six-one width-two'><span  class='font-style'>抵押类型</span></div>
              <div class='item-six-one width-two'><span  class='font-style'>申请类型</span></div>
              <div class='item-six-one width-two'><span  class='font-style'>被担保主债权数额/最高债权数额(元)</span></div>
              <div class='item-six-one width-two'><span  class='font-style'>债务履行期限/债权确定时间</span></div>
              <div class='item-six-one width-two' style='border-right:0px'><span  class='font-style'>登簿时间</span></div>
            </div>
            <div class='item-box-six' style='border-top:0px' v-for='item in  houseData.yd_ql.dyq' :key='item'>
              <div class='item-six-one'><span>{{item.djywzmzshm!=''&&item.djywzmzshm?item.djywzmzshm:'/'}}</span></div>
              <div class='item-six-one'><span>{{item.grqch!=''&&item.grqch?item.grqch:'/'}}</span></div>
              <div class='item-six-one width-two'><span>{{houseData.yd_f.zhlist[0].hlist[0].jzmj}}</span></div>
              <div class='item-six-one width-two'>
                <span v-if="item.dyfs=='1'">一般抵押</span>
                <span v-else-if="item.dyfs=='2'">最高额抵押</span>
                <span v-else>{{item.dyfs}}</span>
             </div>
              <div class='item-six-one width-two'><span>{{houseData.businessinfo.dyq_djyy}}</span></div>
              <div class='item-six-one width-two'><span>{{item.cjjg}}</span></div>
              <div class='item-six-one width-two'><span>{{item.qlqsrq}}/{{item.qljsrq}}</span></div>
              <div class='item-six-one width-two' style='border-right:0px'>
                <span>{{houseData.businessinfo.dyq_djsj!=''&&houseData.businessinfo.dyq_djsj!=null?houseData.businessinfo.dyq_djsj:'/'}}</span>
              </div>
            </div>
            <div class='item-box-six' style='border-top:0px' v-if='isShowTq' :key='item'>
              <div class='item-six-one'><span>/</span></div>
              <div class='item-six-one'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two' style='border-right:0px'><span>/</span></div>
            </div>
          </div>


          <div class='info-third' style='margin-top:30px'>
            <div class='info-first'>
              <div class='first-left'>查封信息</div>
            </div>
            <div class='item-box-seven'>
              <div class='item-seven-box'>限制权人</div>
              <div class='item-seven-box'>查封期限</div>
              <div class='item-seven-box'>查封文号</div>
              <div class='item-seven-box'>查封时间</div>
              <div class='item-seven-box' style='border-right:0px'>备注</div>
            </div>
            <div class='item-box-seven' style='border-top:0px'>
              <div class='item-seven-box'>\</div>
              <div class='item-seven-box'>\</div>
              <div class='item-seven-box'>\</div>
              <div class='item-seven-box'>\</div>
              <div class='item-seven-box' style='border-right:0px'>\</div>
            </div>
          </div>

          <div class='info-third' style='margin-top:30px'>
            <div class='info-first'>
              <div class='first-left'>锁定情况</div>
            </div>
            <div class='item-box-seven'>
              <div class='item-seven-boxt'>锁定人</div>
              <div class='item-seven-boxt'>锁定原因</div>
              <div class='item-seven-boxt' style='border-right:0px'>登记时间</div>
            </div>
            <div class='item-box-seven' style='border-top:0px'>
              <div class='item-seven-boxt'>\</div>
              <div class='item-seven-boxt'>\</div>
              <div class='item-seven-boxt' style='border-right:0px'>\</div>
            </div>
          </div>

           <div class='info-third' style='margin-top:30px;padding-bottom:50px'>
             <div class='text-info'>
               免责声明
             </div>
           </div>
      </div>
    </div>
</template>

<script>
export default {
    name:'housedetailesu',
    data(){
        return{
            houseData: {},
            loadshow:false,
            listData:{},
            isShowtaquan:true,

            taquanArr:[]
        }
    },
    mounted(){
       this.listData=this.$route.query.item;
       this.listData.czlx='ck'
       this.listData.ywxh='15991'
       this.$http.post("/myhouse/business/house/info", this.listData)
      .then((res) => {
        this.houseData = res;
        let syqArr = []
        let dyqArr = []
        try{
        this.taquanArr = this.houseData.yd_ql.dyq
        this.houseData.yd_ql.syq.forEach(item=>{
            if(syqArr.indexOf(item.grqch)<0){
                syqArr.push(item.grqch)
            }
        })
        this.houseData.yd_ql.dyq.forEach(item=>{
            if(dyqArr.indexOf(item.grqch)<0){
                dyqArr.push(item.grqch)
            }
        })
        dyqArr.forEach(item=>{
            if(syqArr.indexOf(item)<0){
               this.isShowTq = false
               this.taquanArr=[]
            }
        })
        }catch(e){
              this.taquanArr = []
        }
       
        this.loadshow=true
      });
    },
    methods:{
        obsever(obj){
            
        },
    }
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
        
    }
}

//表格前标题样式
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


//第一个表格的样式

.item{
            width:100%;
            border:1px solid #000;
            height:22px;
            .item-box-one{
                width:25%;
                height:20px;
                border-right:1px solid #000;
                text-align:center;
                font-size:16px;
                line-height:20px;
                font-weight:bold;
                float:left;
            }
            .item-box-twot{
                width:65%;
                height:20px;
                padding-left:5px;
                text-align:left;
                font-size:16px;
                line-height:20px;
                
                float:left;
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
.item-three-two{
    display:flex;
    width:100%;
    border-bottom:1px solid #000;
    border-left:1px solid #000;
    border-right:1px solid #000;
    .item-box-one{
                width:25%;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:40px;
                font-weight:bold;
                float:left;
            }
            .item-box-two{
                width:25%;
                
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:20px;
                float:left;
                text-align:left;
                padding-left:5px;
                word-wrap:break-word;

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
//第二个表格样式
.item-box-four{
     width:100%;
     border:1px solid #000;
     height:22px;
     box-sizing:border-box;
     .item-four-one{
         width:22.5%;
         box-sizing:border-box;
         float:left;
         font-size:14px;
         text-align:center;
         font-weight:bold;
         height:20px;
         line-height:20px;
         border-right:1px solid #000;
     }
     .item-four-two{
         width:10%;
         box-sizing:border-box;
         float:left;
         font-size:14px;
         text-align:center;
         font-weight:bold;
         height:20px;
         line-height:20px;
         border-right:1px solid #000;
     }
}
.item-box-five{
     width:100%;
     border-bottom:1px solid #000;
     border-left:1px solid #000;
     border-right:1px solid #000;
     height:40px;
     .item-four-one{
         width:22.5%;
         box-sizing:border-box;
         float:left;
         font-size:14px;
         text-align:center;
       
         height:40px;
         line-height:20px;
         border-right:1px solid #000;
     }
     .item-four-two{
         width:10%;
         box-sizing:border-box;
         float:left;
         font-size:14px;
         text-align:center;
         
         height:40px;
         line-height:40px;
         border-right:1px solid #000;
     }
     .item-four-one-line{
         line-height:40px;
     }
}


//第三个表格样式
.item-box-six{
    height:82px;
    width:100%;
    border:1px solid #000;
    .item-six-one{
        float:left;
        height:80px;
        display:flex;
        justify-content:center;
        align-items:center;
        width:17%;
        border-right:1px solid #000;
        box-sizing:border-box;
        .font-style{
              font-weight:bold;
        }
    span{
       word-wrap:break-word;
       width:100%;
       text-align:center;
       line-height:20px;
       vertical-align:top;
       padding-left:2px;
       padding-right:2px;
      
    }
    }
    .width-two{
        width:11%;
    }
}

//第四个表格样式
.item-box-seven{
    height:22px;
     width:100%;
    border:1px solid #000;
    .item-seven-box{
        width:20%;
         float:left;
        height:20px;
        font-size:14px;
        line-height:20px;
        text-align:center;
        border-right:1px solid #000;
        box-sizing:border-box;
    }
    .item-seven-boxt{
         width:33%;
         float:left;
        height:20px;
        font-size:14px;
        line-height:20px;
        text-align:center;
        border-right:1px solid #000;
        box-sizing:border-box;
    }
    .text-info{
        line-height:20px;
        font-size:14px;

    }
}
</style>