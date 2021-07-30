<template>
    <div>
         <div class='biaoji'>
            <div class='house'></div>
            <div class='biaoji-two'>当前位置:</div>
            <div style='float:left'  v-for='(item,index) in textArr' :key='item'>
                <div class='biaoji-three' :class="{'isHighLight':index==textArr.length-1}">{{item}}</div>
                <div class='icon' v-if='index!=textArr.length-1'>
                    <v-icon >mdi-greater-than</v-icon>
                </div>
            </div>
            
           
        </div>
        <div class='infotable'>
          <div class='header'>
            <div class='item'>{{textArr[1]}}</div>
          </div>
          <div class='item-two' v-for='(item,index) in infoarr' 
          :class="{'isactive':index==(infoarr.length-1)}" :key='index' @click='openInfo(item)'> 
          {{item.title}}<span style='float:right;color: #999;'>{{item.date}}</span></div>
        </div>
        <div class='paper'>
            <div class='last'></div>
        </div>
    </div>
</template>

<script>
export default {
    name:'text',
    data(){
        return {
             infoarr:[1,2],
             textArr:['首页','政策法规'],
              listInfoOne:[
                ],
              listInfotwo:[
                ],
                listInfoThree:[
                   
                ]
        }
    },
    mounted(){
        console.log(this.$route.query.type)
        if(this.$route.query.type==1){
            this.textArr[1] = '通知公告'
            this.infoarr = this.listInfotwo
            this.initinfo()
        }else if(this.$route.query.type==2){
            this.textArr[1] = '政策法规'
            this.infoarr = this.listInfoOne
            this.initinfo()
        }else {
            this.textArr[1] = '操作指南'
            this.infoarr = this.listInfoThree
             this.initinfo()
        }
        
    },
    methods:{
        openInfo(item){
         let type =this.$route.query.type
         console.log(item)
                this.$router.push({path:'/govlogintext/textcontent',
                query:{
                    type: type,
                    date:item.date,
                    title:item.title,
                    pdfid:item.pdfId||'',
                    uploadUnit:item.uploadUnit
                }
                })
    },
    initinfo(){
        let type =this.$route.query.type
        this.$http.get(`/file/getAllPdf?type=${type}&pageSize=${10}&pageNumber=${1}`
                ).then(res=>{
                    this.infoarr = []
                     res.forEach(item=>{
                        let obj = {
                            title : item.title,
                            date:item.yybh.slice(0,4)+'-'+item.yybh.slice(4,6)+'-'+item.yybh.slice(6,8),
                            type:1,
                            pdfId:item.pdfId||'',
                            uploadUnit:item.uploadUnit
                        }
                         this.infoarr.push(obj)
                    })
                })
    },
    }
}
</script>

<style lang="scss" scoped>
 .biaoji{
         height: 40px;
         width: 1200px;
         margin-left: auto;
         margin-right: auto;
        
         .house{
             margin-top: 12px;
             width: 16px;
             height: 16px;
              background: url('../../../assets/house.png');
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
         .isHighLight{
             color: black;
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
     .infotable{
         
         width: 1200px;
         margin-left: auto;
         margin-right: auto;
         box-sizing:border-box;
         height: 640px;
         border: 1px solid #d0d5da;
         padding-bottom:10px;
         .header{
             height:40px;
             width:100%;
             background: #f0f1f4;;
             .item{
                 width:120px;
                 height:40px;
                 text-align:center;
                 border-top: 2px solid #1d87d1;
                 box-sizing:border-box;
                 background:#fff;
                 line-height:38px;
                 font-size:14px;
                 color: #1d87d1;
             }
            
         }
          .item-two{
                 height:40px;
                 width:100%;
                 border-bottom: 1px dashed #d0d5da;
                 box-sizing: border-box;
                 line-height:39px;
                 padding-left:10px;
                 padding-right:10px;
                 font-size:14px;
                 cursor: pointer;
             }
             .isactive{
                 border:none
             }
     }
  .paper{
      width: 1200px;
      margin-left: auto;
      margin-right: auto;
      height: 55px;
      display: flex;
      align-items: center;
      justify-content: center;
      .last{
          width: 68px;
          height: 30px;
          
      }
  }
</style>