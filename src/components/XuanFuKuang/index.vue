<template>
    <div class='xuanfu' ref='xuanfu'  v-if='activecontent'>
        <div class='fangda'  @mousedown="move"   v-show='showfangda'>
             <div class='fangda-text'>拖曳</div>
             <div  class='fangda-text-two' @click="boxfangda('fangda')">放大</div>
        </div>
        <div class='xuanfu-title' v-show='!showfangda'  @mousedown="move">
            <div class='left'>附件预览</div>
            
            <div class='right'  @click='emitclick' color="darken-2">
                 <v-icon class="hover">mdi-close</v-icon>
            </div>
            <div class='right-two'  @click="boxfangda('shuoxiao')" color="darken-2">
                <div class='shuoxiao'></div>
            </div>
        </div>
        <div  class='xuanfu-content' v-show='!showfangda'>
            <!-- 拖曳放大缩小盒子 -->
            <div class='move-div-left'  @mousedown.stop="moreContent">
               
                 <v-icon dark>
                           mdi-arrow-all
                        </v-icon>
            </div>

            <div class='xuanfu-content-left'>
                <div class='img-arr' v-for='(img,index) in imgArr' :key="index+'img'" >
                    <template v-if='img.uploadList.length>0'>
                        <div class='img-title' :class="{background_none:index!=showactive}" @click='showImgArr(index)'>{{img.wjmc}}</div>
                        <div class='imgsrc-box' :class="{height_none:index!=showactive}">
                            <div class='img-contnet' v-for='(imgsrc,indext) in img.uploadList' :key="indext+'imgsrc'">
                                <img  v-if="
                                      $bit
                                        .returnImgUrl(imgsrc)
                                        .substring($bit.returnImgUrl(imgsrc).length - 3) == 'pdf'
                                        ||
                                      $bit
                                        .returnImgUrl(imgsrc)
                                        .substring($bit.returnImgUrl(imgsrc).length - 3) == 'PDF'

                                    "
                                     src="../../assets/Pdf.png"
                                     :class="{border_light:imgsrc.zjlj==showImgObj.zjlj}"
                                     @click="showImgItem(imgsrc,'pdf')"
                                    >
                                <img v-else  :class="{border_light:imgsrc.zjlj==showImgObj.zjlj}"  @click="showImgItem(imgsrc,'img')" :src='imgsrc.zjlj' />
                            </div>
                        </div>
                           
                    </template>
                    
                </div>
            </div>
            <div  @mousedown="move" class='xuanfu-content-right'>
                <div v-if="showimgOrPDF=='pdf'" class='plus-button-tt' @click="pdfssuofang('add')">
                    <v-btn class="mx-2" fab dark small color="primary">
                        <v-icon dark>
                            mdi-plus
                        </v-icon>
                    </v-btn>
                </div>
                 <div v-if="showimgOrPDF=='pdf'&&showpdfxuanzhun" style="left:40px" class='plus-button-tt' @click="pdfxuanzhuan('left')">
                     <div class='button-div'>
                        <img :src='img[0]' />
                    </div>
                </div>
                
                
                <div v-if="showimgOrPDF=='pdf'" class='mdi-button' @click="pdfssuofang('mdi')">
                    <v-btn class="mx-2" fab dark small color="primary">
                        <v-icon dark>
                           mdi-minus 
                        </v-icon>
                    </v-btn>
                </div>
                 <div v-if="showimgOrPDF=='pdf'&&showpdfxuanzhun" style="right:40px" class='mdi-button' @click="pdfxuanzhuan('right')">
                    <div class='button-div'>
                        <img :src='img[1]' />
                    </div>
                </div>

                 <div v-if="showimgOrPDF=='img'" class='mdi-button'  @click='rightimg'>
                    <div class='button-div'>
                        <img :src='img[1]' />
                    </div>
                </div>

                 <div v-if="showimgOrPDF=='img'" class='plus-button-tt' @click='leftimg'>
                    <div class='button-div'>
                        <img :src='img[0]' />
                    </div>
                </div>

                
                 
                <div v-if="showimgOrPDF=='img'" ref='showimg' id='showimg' @mousewheel="imgfangda" @mousedown.stop="moveimg" class='right-img-box'>
                     <img   :src='showImgObj.zjlj' />
                </div>
                <div v-if="showimgOrPDF=='pdf'"   class='pdf-content' >
                    <div class="pdfview" ref='pdfbox_item' @mousedown.stop="movepddf" >
                        <div class='pdfboxview' v-for="(page,index) in pdfList" :key="page">
                            <canvas class='pdf-canvas' :id="'pdfCanvas'  + index"></canvas>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<script>
//import Pdfh5 from 'pdfh5';
import PDFJS from "pdfjs-dist";
//import workerSrc from 'pdfjs-dist/build/pdf.worker.entry'
import axios from 'axios';
import left from '../../assets/leftdown.png'
import right from '../../assets/rightdown.png'
export default {
    created() {
        PDFJS.GlobalWorkerOptions.workerSrc = require("pdfjs-dist/build/pdf.worker.min.js");
        //this.getPdfFile(this.pdfData.licenseId);
    },


    name:'xuanfukuang',
    props:{
        imgArr:{
            type:Array,
            default(){
                return []
            },
        },
        showbox:{
            type:Boolean,
            default(){
                return false
            },
        }
    },
    watch:{
        showbox:function(){
                this.activecontent = this.showbox
        },
    },
    data(){
        return {
            showactive:0,
            showImgObj:{},
            activecontent:false,

            showHeight:300,
            showwidth:300,
            showpdfwidth:560,
            showimgOrPDF:'img',
            uuid:this.$bit.uuid(),

            showpdf:true,

            pdfdata:{},
            xuanzhuang:0,

            offHight:500,
            offWidth:500,

            img:[left,right],
            //pdf旋转判断数据
            showpdfxuanzhun:false,
            //pdf旋转数字数据
            pdfxuanzhuanjiaodu:0,

            showfangda:false,

            pdfList:[],
            pdfDoc:null,

            xuanzhuangStatus:0,
            canvasWidth:720,
            canvasHeight:1008,
        }
    },
    methods:{
        //切换盒子状态
        boxfangda(str){
            if(str=='shuoxiao'){
                this.showfangda = !this.showfangda 
                let odiv = this.$refs.xuanfu
                this.offHight = odiv.offsetHeight 
                this.offWidth = odiv.offsetWidth
                odiv.style.height = 40 + 'px'
                odiv.style.width =120 + 'px'
            }else{
                this.showfangda = !this.showfangda 
                let odiv = this.$refs.xuanfu
               
                odiv.style.height = this.offHight + 'px'
                odiv.style.width =  this.offWidth + 'px'
            }
        },
        //放大缩小盒子
        moreContent(e){
            let odiv = this.$refs.xuanfu
            let disX = e.clientX 
            let disY = e.clientY
            let height = odiv.offsetHeight 
            let width = odiv.offsetWidth

            document.onmousemove = (e)=>{
              
                let left = e.clientX - disX;    
                let top = e.clientY - disY;
                this.offWidth = width + left
                this.offHight = height + top
                
                if( this.offHight>=500){
                    odiv.style.height = this.offHight + 'px'
                }
                if( this.offWidth>=500){
                    odiv.style.width = this.offWidth + 'px'
                }
            }
            document.onmouseup = (e) => {
                document.onmousemove = null;
                document.onmouseup = null;
            };
        },
        move(e){
            let odiv = this.$refs.xuanfu
             //算出鼠标相对元素的位置
            let disX = e.clientX - odiv.offsetLeft;
            let disY = e.clientY - odiv.offsetTop;
            document.onmousemove = (e)=>{       //鼠标按下并移动的事件
                //用鼠标的位置减去鼠标相对元素的位置，得到元素的位置
                let left = e.clientX - disX;    
                let top = e.clientY - disY;
                
                //绑定元素位置到positionX和positionY上面
                this.positionX = top;
                this.positionY = left;
                
                //移动当前元素
                
                odiv.style.left = left + 'px';
                odiv.style.top = top + 'px';
            };
            document.onmouseup = (e) => {
                document.onmousemove = null;
                document.onmouseup = null;
            };
        },
        
        moveimg(e){
            let odiv = this.$refs.showimg
             //算出鼠标相对元素的位置
            let disX = e.clientX - odiv.offsetLeft;
            let disY = e.clientY - odiv.offsetTop;
            document.onmousemove = (e)=>{       //鼠标按下并移动的事件
                //用鼠标的位置减去鼠标相对元素的位置，得到元素的位置
                let left = e.clientX - disX;    
                let top = e.clientY - disY;
                
                //绑定元素位置到positionX和positionY上面
                this.positionX = top;
                this.positionY = left;
                
                //移动当前元素
                
                odiv.style.left = left + 'px';
                odiv.style.top = top + 'px';
            };
            document.onmouseup = (e) => {
                document.onmousemove = null;
                document.onmouseup = null;
            };
        },
        
        movepddf(e){
            let odiv = this.$refs.pdfbox_item
             //算出鼠标相对元素的位置
            let disX = e.clientX - odiv.offsetLeft;
            let disY = e.clientY - odiv.offsetTop;
            document.onmousemove = (e)=>{       //鼠标按下并移动的事件
                //用鼠标的位置减去鼠标相对元素的位置，得到元素的位置
                let left = e.clientX - disX;    
                let top = e.clientY - disY;
                
                //绑定元素位置到positionX和positionY上面
                this.positionX = top;
                this.positionY = left;
                
                //移动当前元素
                
                odiv.style.left = left + 'px';
                odiv.style.top = top + 'px';
            };
            document.onmouseup = (e) => {
                document.onmousemove = null;
                document.onmouseup = null;
            };
        },

        showImgArr(index){
                this.showactive = index
        },

        showImgItem(item,str){
           
            if( this.showImgObj.zjlj==item.zjlj ){

            }else{
                //不管是pdf还是图片先隐藏pdf旋转按钮
                this.showpdfxuanzhun = false
                this.pdfxuanzhuanjiaodu = 0
                if(this.showimgOrPDF=='img'){
                    this.xuanzhuang = 0
                    let odiv = this.$refs.showimg
                    odiv.style.transform = 'rotate('+ this.xuanzhuang+'deg)'
                    
                }

                this.showimgOrPDF = str
                this.showImgObj = item
                if(str=='pdf'){
                    this.showpdfwidth = 720
                    this.canvasWidth =720
                    this.canvasHeight=1008
                    this.showpdf = true
                    axios.get( window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`, {
                        responseType: 'arraybuffer'
                     }).then(res=>{
                           this.pdfList = []
                           const content = res.data;
                           let file = new Blob([content], {
                            type: "application/pdf;charset-UTF-8"
                            });
                            const objectURL = URL.createObjectURL(file);
                            this.pdfList.push(objectURL);
                            this._loadFile(objectURL);

                     })
            
                }else{
                   
                }
                
               
                this.showHeight = 300
                this.showwidth =300
            }
            
        },
        _renderPage(num,scaleNum) {
            this.pdfDoc.getPage(num).then(page => {
                let canvas = document.getElementById("pdfCanvas" + (num-1 ));
                var vp = null
                if(scaleNum){
                     vp = page.getViewport({ scale: scaleNum });
                }else{
                     vp = page.getViewport({ scale: 2 });
                }
                
                let ctx = canvas.getContext("2d");
                let dpr = window.devicePixelRatio || 1;
                let bsr =
                ctx.webkitBackingStorePixelRatio ||
                ctx.mozBackingStorePixelRatio ||
                ctx.msBackingStorePixelRatio ||
                ctx.oBackingStorePixelRatio ||
                ctx.backingStorePixelRatio ||
                1;
                let ratio = dpr / bsr;
                console.log(ratio)
                let viewport = page.getViewport({
                    scale: window.innerWidth / vp.width
                });
               
                canvas.width = 720
                canvas.height = 1008
                canvas.style.width = 720 + "px";
                canvas.style.height = 1008 + "px";

                ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
                let renderContext = {
                canvasContext: ctx,
                viewport: viewport
                };
                console.log(canvas, "------");
                if (canvas) {
                    page.render(renderContext);
                }
                if (this.pdfList > num) {
                    this._renderPage(num + 1);
                }else{
                    this.showpdfxuanzhun = true
                    this.$refs.pdfbox_item.style.width = 720 + 'px'
                }
            });
        },
        _loadFile(url) {
        PDFJS.getDocument(url).promise.then(pdf => {
            this.pdfDoc = pdf;
            const pdfPages = this.pdfDoc.numPages;
            this.pdfList = pdfPages;
            this.$nextTick(() => {
            this._renderPage(1);
            });
        });
        },

        pdfssuofang(str){
            let pdfWidth = 0
            if(this.xuanzhuangStatus==0||this.xuanzhuangStatus==3){
                pdfWidth = 78.4
            }else{
                pdfWidth = 56
            }
            if(str=='add'){
                let odiv = this.$refs.pdfbox_item
                odiv.style.width = this.showpdfwidth + pdfWidth +'px'
                let canvasArr = document.querySelectorAll('.pdf-canvas')
                canvasArr.forEach(div=>{
                    div.style.width = this.canvasWidth + 56 +'px'
                    div.style.height =(this.canvasHeight + 56*1.4)+ 'px'
                })
                this.showpdfwidth = this.showpdfwidth + pdfWidth
                this.canvasWidth = this.canvasWidth + 56
                this.canvasHeight = this.canvasHeight + 56*1.4
            }else{
                if(this.showpdfwidth<=720){
                    return this.$message.error('已经到最小')
                }
                let odiv = this.$refs.pdfbox_item
                odiv.style.width = this.showpdfwidth - pdfWidth +'px'
                let canvasArr = document.querySelectorAll('.pdf-canvas')
                canvasArr.forEach(div=>{
                    div.style.width = this.canvasWidth - 56 +'px'
                    div.style.height = (this.canvasHeight - 56*1.4) + 'px'
                })
                this.showpdfwidth = this.showpdfwidth - pdfWidth
                this.canvasWidth = this.canvasWidth - 56
                this.canvasHeight = this.canvasHeight - 56*1.4
            }
        },
        pdfxuanzhuan(str){
            if(str=='right'){
                if(this.xuanzhuangStatus==3){
                    this.xuanzhuangStatus = 0
                    this.pdfxuanzhuanjiaodu = this.xuanzhuangStatus*90
                }else{
                    this.pdfxuanzhuanjiaodu = (this.xuanzhuangStatus+1)*90
                    this.xuanzhuangStatus = this.xuanzhuangStatus+1
                }
            }else{
                if(this.xuanzhuangStatus==0){
                    this.xuanzhuangStatus = 3
                    this.pdfxuanzhuanjiaodu = this.xuanzhuangStatus*90
                }else{
                    this.pdfxuanzhuanjiaodu =  (this.xuanzhuangStatus-1) * 90
                    this.xuanzhuangStatus =this.xuanzhuangStatus-1
                }
            }
            //外层盒子长宽互换
            if(this.xuanzhuangStatus==0||this.xuanzhuangStatus==3){
                this.$refs.pdfbox_item.style.width = this.showpdfwidth/1.4  +'px'
                this.showpdfwidth = this.showpdfwidth/1.4
            }else{
                this.$refs.pdfbox_item.style.width = this.showpdfwidth*1.4  +'px'
                this.showpdfwidth = this.showpdfwidth*1.4
            }
            let documentArr = document.querySelectorAll('.pdf-canvas')
            documentArr.forEach(node=>{
                node.style.transform=  `rotate(${this.pdfxuanzhuanjiaodu}deg)`
            })
        },
        imgfangda(e){
        
            let y =  e.deltaY>0 ? '向下' : '向上'
            let odiv = document.querySelector('#showimg')
            if(y=='向上'){
                if(this.showHeight>=1500){
                    this.$message.error('已经达到最大缩放比例')
                    return false
                }
                odiv.style.height = this.showHeight + 30 +'px'
                 odiv.style.width = this.showwidth + 30 +'px'
                 this.showHeight = this.showHeight +30
                 this.showwidth = this.showwidth +30
            }else{
                console.log('向下')
                if(this.showHeight<=300){
                    this.$message.error('已经达到最小缩放比例')
                    return false
                }
                odiv.style.height = this.showHeight - 30 +'px'
                odiv.style.width = this.showwidth - 30 +'px'
                this.showHeight = this.showHeight -30
                this.showwidth = this.showwidth - 30
            }
        },
        emitclick(){
            this.showactive = 0
            this.showImgObj = {}
            let odiv = this.$refs.xuanfu
            odiv.style.height = 500 + 'px'
            odiv.style.width =500 + 'px'
            this.$emit('cancelShowfujian')
           
                
        },
        rightimg(){
            this.xuanzhuang = this.xuanzhuang + 90
            let odiv = this.$refs.showimg
            odiv.style.transform = 'rotate('+ this.xuanzhuang+'deg)'
        },
        leftimg(){
            this.xuanzhuang = this.xuanzhuang - 90
            let odiv = this.$refs.showimg
            odiv.style.transform = 'rotate('+ this.xuanzhuang+'deg)'
        },
        
    }
}
</script>

<style lang="scss" scoped>
@import '../../pages/pdfView/pdfh5.css';
    .xuanfu{
        z-index:20;
        position: absolute;
        width: 500px;
        height: 500px;
        top: 100px;
        left: 100px;
        border-width: 1px;
        border-style: solid;
        border-radius: 2px;
        background-color: #fff;
        color: #666;
        border-color: #eee;
        box-shadow: 1px 1px 4px rgb(0 0 0 / 8%);
        background-color: #FAFAFA;
     
    }
   
    .fangda{
       
        height: 40px;
        width: 120px;
        color: #eee;
        line-height:40px;
        text-align: center;
        .fangda-text{
            width: 60px;
            height: 40px;
            line-height:40px;
            text-align: center;
            color: #eee;
            background-color: #1976d2;
            font-size: 14px;
              float: left;
        }
        .fangda-text-two{
            width: 60px;
            height: 40px;
            line-height:40px;
            text-align: center;
            color: #1976d2;
            font-size: 14px;
            float: left;
            border: 1px solid #1976d2;
            box-sizing: border-box;
        }
    }
    .move-div-left{
        position: absolute;
        right: -15px;
        top: calc(50% - 15px);
        height: 30px;
        width: 30px;
        cursor: pointer;
        border-radius: 50%;
        z-index:20;
        display: flex;
        align-items: center;
        justify-content: center;
         background-color: #1976d2;
            box-shadow: 0px 3px 5px -1px rgb(0 0 0 / 20%), 0px 6px 10px 0px rgb(0 0 0 / 14%), 0px 1px 18px 0px rgb(0 0 0 / 12%);
    }

    .xuanfu-title{
        width: 100%;
        height: 40px;
        border-bottom: 1px solid #eee;
        cursor: pointer;
        .left{
            padding-left: 20px;
            line-height: 40px;
            float: left;
            
        }
        .right{
            width: 60px;
            height: 40px;
            line-height: 40px;
            text-align: center;
            float: right;
            margin-top:-1px;
            margin-right: -1px;

        }
        .right-two{
            width: 60px;
            height: 40px;
            line-height: 40px;
            text-align: center;
            float: right;
            margin-top:-1px;
            margin-right: -1px;
            display: flex;
            align-items: center;
            justify-content: center;
            .shuoxiao{
                width: 20px;
                height: 3px;
                background:  #666;            }
        }
        .right-two:hover{
            background: #1976d2;
             ::v-deep .shuoxiao{
                  background:#fff !important;
            }
        }
        .right:hover{
            background: #e91e63;
           
            ::v-deep .hover{
                  color:#fff !important;
            }
        }
    }
    .xuanfu-content{
        height: calc(100% - 41px);
        width: 100%;
        position: relative;
    }
    .xuanfu-content-left::-webkit-scrollbar { width: 0 !important }
   
    .xuanfu-content-left{
        -ms-overflow-style: none;
        overflow: -moz-scrollbars-none;
        height: 100%;
        width: 110px;
        border-right:  1px solid #eee ;
        float: left;
        overflow-y: scroll;
      
        .img-arr{
           
           
                .img-title{
                    width: 110px;
                    padding-left: 5px;
                    padding-right: 5px;
                    line-height: 20px;
                    text-align: center;
                    font-size: 12px;
                    cursor: pointer;
                    background: #009688;
                    color:#fff;
                }
                .imgsrc-box{
                      border-bottom: 2px solid #009688;
                      transition: height 2s;
                      
                      .img-contnet{
                        padding: 10px;
                        width: 110px;
                        cursor: pointer;
                        img{
                            width: 100%;
                        }
                    }
                }
                
            }
    }
     .xuanfu-content-right{
       height: 100%;
       width:calc(100% - 115px);
       float: left;
       position: relative;
       overflow: hidden;
       .right-img-box{
            position: absolute;
            left: calc(50% - 150px);
            top:calc(50% - 150px)  ;
            width: 300px;
            height: 300px;
            transform: rotate(0deg);
            transition: transform 0.4s ease-in-out;
            img{
             width: 100%;
             height: 100%;
             pointer-events:none;
            }
       }
        
        
    }

    .height_none{
        height: 0px !important;
        overflow: hidden !important;
      
    }
    .background_none{
        background: none !important;
         color: #666 !important;
    }
    .border_light{
          border: 2px solid #009688 !important;
    }
    .dialog-img{
     ::v-deep img{
             pointer-events:none;
        }
    }
    .pdfbox-item{
        width: 560px;
        position: absolute;
        top: 0px;
        left: 0px;
        border:  2px solid #009688 !important;
    }
    .pdf-content{
        width: 100%;
        height: 100%;
        overflow: hidden;
        position: relative;
       
    }
    .mdi-button{
        position: absolute;
        right: 80px;
        top: 10px;
        z-index:2000;
          .button-div{
            height: 40px;
            width: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #1976d2;
            box-shadow: 0px 3px 5px -1px rgb(0 0 0 / 20%), 0px 6px 10px 0px rgb(0 0 0 / 14%), 0px 1px 18px 0px rgb(0 0 0 / 12%);
        }
    }
    .plus-button-tt{
        position: absolute;
        left: 80px;
        top: 10px ;
        z-index:2000;
          .button-div{
            height: 40px;
            width: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #1976d2;
            box-shadow: 0px 3px 5px -1px rgb(0 0 0 / 20%), 0px 6px 10px 0px rgb(0 0 0 / 14%), 0px 1px 18px 0px rgb(0 0 0 / 12%);
        }
    }

    .transform90{
        transform: rotate(9deg);
    }
    .transform180{
         transform: rotate(180deg);
    }
    .transform270{
         transform: rotate(270deg);
    }
    .transform0{
         transform: rotate(0deg);
    }
    .pdfboxview{
        display: flex;
        align-items: center;
        justify-content: center;
        
      
    }
    .pdfview{
        width:730px;
        height: 600px;
        overflow-y: scroll;
        overflow-x: hidden;
        position: absolute;
        top:0px;
        left: 0px;
        box-shadow:0 10px 16px 0 rgba(0,0,0,0.2),0 6px 20px 0 rgba(0,0,0,0.19);
    }
    .pdf-canvas{
        width: 100%;
    }
</style>