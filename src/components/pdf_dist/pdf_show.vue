<template>
  <div class='pdf-box'>
      <div class='pdfboxview' v-for="(page,index) in pdfList" :key="page">
            <canvas class='pdf-canvas' :id="'pdfCanvas'  + index"></canvas>
        </div>
  </div>
</template>

<script>
import PDFJS from "pdfjs-dist";

import axios from 'axios';
export default {
    props:{
        pdfurl: {
            type:String,
            default(){
                return ''
            },
        }
    },
    watch:{
        pdfurl:function(){
            if(this.pdfurl!=''){
                this.init(this.pdfurl)
            }
        },
    },
    name:'pdf_show',
    created() {
        PDFJS.GlobalWorkerOptions.workerSrc = require("pdfjs-dist/build/pdf.worker.min.js");
    },  
    mounted(){
        if(this.pdfurl!=''){
            this.init(this.pdfurl)
        }
    },
    data(){
        return {
            pdfList:[],
        }
    },
    methods:{
        init(url){
            axios.get( url, {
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
        },
        _renderPage(num,scaleNum) {
                this.pdfDoc.getPage(num).then(page => {
                    let canvas = document.getElementById("pdfCanvas" + (num-1 ));
                    var vp = null
                    vp = page.getViewport({ scale: 2 });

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
                    
                    let viewport = page.getViewport({
                        scale: window.innerWidth / vp.width
                    });
                
                    canvas.width = 100+'%'
                    canvas.height = 100+'%'
                    canvas.style.width = 100+'%'
                    canvas.style.height = 100+'%'

                    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
                    let renderContext = {canvasContext: ctx,viewport: viewport};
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
    },
}
</script>

<style lang="scss" scoped>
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
</style>