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
        <div class='content'>
            <div class='title'>{{textArr[2]}}</div>
            <div class='title-info'><span style='margin-right:20px'>创建时间：{{date}}</span>
            <span>作者：{{govTitle}}</span>
            </div>
            
             <!-- <img :src='src' class='img' > -->
             <div v-if='showImgOrPdf' :id="`demo_${uuid}`"></div>
              <div class='imgDivBox' v-if='!showImgOrPdf'>
                  <img :src='imgurl' />
              </div>
        </div>
       
    </div>
</template>

<script>
import Pdfh5 from 'pdfh5';
import img1 from '../../../assets/政策1.jpg'
import img2 from '../../../assets/政策2.jpg'
import img3 from '../../../assets/政策3.jpg'

import img4 from '../../../assets/公告1.jpg'
import img5 from '../../../assets/公告2.jpg'
import img6 from '../../../assets/公告3.jpg'
import axios from 'axios';
export default {
    name:'textcontent',
    data(){
        return {
             infoarr:[1,2],
             textArr:['首页','政策法规','测试文件'],
             	uuid:this.$bit.uuid(),
             date:'',
             type:null,
             baseurl:'',
             pdfh5:null,
             imgarr:[{
                 img:img1,
                 cc:'政策1',
             },
             {
                 img:img1,
                 cc:'政策2',
             },
             {
                 img:img3,
                 cc:'政策3',
             },
             {
                 img:img4,
                 cc:'公告1',
             },
             {
                 img:img5,
                 cc:'公告2',
             },
              {
                 img:img6,
                 cc:'公告3',
             },],
             ceshicc:'',
             src:"",
             pdfid:'',

             govTitle:"",

             showImgOrPdf:false,
             imgurl:''
        }
    },
    mounted(){
        if(this.$route.query.type==3){
          this.govTitle = '盐城市不动产中心'
          this.imgurl = this.$route.query.url
        }else{
            this.showImgOrPdf = true
          this.pdfid = this.$route.query.pdfid
          this.govTitle = this.$route.query.uploadUnit
        }
        this.textArr[2] = this.$route.query.title
        this.date = this.$route.query.date

       if(this.$route.query.type==1){
            this.textArr[1] = '通知公告'
        }else{
            this.textArr[1] = '政策法规'
        }
     
      
        this.initceshi()
    },
    methods:{
        initceshi(){
        let a =  window.location.href.split('//')[1].split('/')[0]
        let arrhref =''
        if( window.location.href.split('//')[1].split('/')[0]=='localhost:8080'){
           arrhref = window.baseConfig.baseUrl+'/file/getPdfStream?wjxh='+this.pdfid
        }else{
           arrhref = "http://"+a+'/ii-ui/file/getPdfStream?wjxh=' +this.pdfid
        }
            axios.get(arrhref, {
                responseType: 'arraybuffer'
                })
                .then(res => {
                    console.log(res.data)
                this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
                    data: res.data
                });
                });
        }
    }

}
</script>

<style lang="scss" scoped>
@import './pdfh5.css';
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
     .content{
         padding: 20px;
         width: 1200px;
         
         margin-left: auto;
         margin-right: auto;
         box-sizing: border-box;
        .imgDivBox{
            display: flex;
            justify-content: center;
            img{
                width: 800px;
            }
        }
         .title{
             height: 46px;
             width: 100%;
             text-align: center;
             color: #191919;
             font: 26px/180% Microsoft YaHei;
         }
         .title-info{
             margin-top: 15px;
             margin-bottom: 30px;
             padding: 15px 35px;
             font-size: 14px;
             color: #999;
             display: flex;
             align-items: center;
             justify-content: center;
             border-bottom: 1px solid #ccc ;
             
         }
     }
     .pdf-box{
         width: 1200px;
          overflow-y:auto ;
         background: red;
         
     }
     .img{
             width: 1200px;
         }
         
</style>