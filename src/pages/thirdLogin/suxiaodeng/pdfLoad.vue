<template>
    <div class='content'>
         <div class='content-title'>
             <img src='../../../assets/upload.png' />
             <span>政策文件上传</span>
         </div>
         <div class='form-box'>
             <div class='form-item'>
                 <div class='input-item'>
                     <label for="textt">文件标题:</label>
                     <input type='text' id='textt' v-model='notBlank' placeholder='请输入文件标题' />
                 </div>
                 
                 <div class='input-item'>
                     <label for="texttt">文件标题:</label>
                     <input type='text' id='texttt' v-model='uploadUnit' placeholder='请输入上传单位' />
                 </div>
                 <div class='input-item'>
                     <span>文件类型:</span>
                     <v-select    :items="items"  item-text="text" item-value="value"  v-model='select'></v-select>
                     <!-- <bit-date 
						auto-grow 
						date 
						placeholder="请选择日期" 
					></bit-date> -->
                 </div>
             </div>
             
         </div>
         
         <div class='label'>
             <div class='file-click'>
                  <label for="male">请选择pdf</label>
                  <input
                      type="file"
                      @change="uploadFile1($event)"
                      title
                      class="upload-file"
                      id="male"
                />
             </div>
              <div class='showpdf'>
                  <div class='infotable'>
                    <div class='header'>
                        <div class='item' :class="{'item-active':isactive=='政策法规'}" @click="tabClick('政策法规')">政策法规</div>
                        <div class='item' :class="{'item-active':isactive=='通知公告'}" @click="tabClick('通知公告')">通知公告</div>
                         <div class='item' :class="{'item-active':isactive=='操作指南'}" @click="tabClick('操作指南')">操作指南</div>
                    </div>
                    <div class='item-two' v-for='(item,index) in infoarr' 
                    :class="{'isactive':index==(infoarr.length-1)}" :key='index' > 
                    {{item.title}}
                     <span style='float:right;color: #999;margin-left:10px;cursor: pointer;' @click='deletePdf(item)'>删除</span>
                     <span style='float:right;color: #999;'>{{item.date}}</span>
                   
                    </div>
                  </div>
              </div>
         </div>
       
        
    </div>
</template>

<script>
import Pdfh5 from 'pdfh5';
export default {
    name:'pdfload',
    data(){
        return{
            items: [{text:'操作指南',value:3},{text:'政策法规',value:2},{text:'通知公告',value:1}],
            notBlank:'',
            select:null,
            base645:"",
            uploadUnit:'',

             infoarr:[ ],

             isactive:"政策法规",

             infoarrTypeOne:[],
             infoarrTypenTwo:[],
             infoarrTypenThree:[]
        }
        
    },
    mounted(){
        this.initPdfList()
    },
    methods:{
      uploadFile1(e) {
          console.log('aaaa')
      let v = Array.from(e.target.files)[0];
      let type = v.type.split("/")[1];
      let that = this
        if( type != "pdf"){
             this.$message.error("上传格式不正确.014MDX");
        }else if(this.uploadUnit==''){
            this.$message.error("请输入上传单位");
        }
        else if(this.notBlank==''){
            this.$message.error("请输入文章标题");
        }else if(!this.select){
            this.$message.error("请选择文章类型");
        }
        else{
            let reader = new FileReader();
            reader.readAsDataURL(v);
           
            reader.onload = async function () {
            let valueUrl = this.result.split(',')[1];
            console.log(valueUrl)
              that.$http
                .post("/file/pdfUpload", {
                type:that.select,
                title:that.notBlank,
                pdfData:valueUrl,
                uploadUnit:that.uploadUnit
                }).then(res=>{
                     this.$message.success("上传成功");
                })
            }
        }
    },
 
    tabClick(str){
        this.isactive = str
        if(str=='政策法规'){
            this.infoarr = this.infoarrTypeOne
        }else if(str=='通知公告'){
            this.infoarr = this.infoarrTypenTwo
        }else{
            this.infoarr = this.infoarrTypenThree
        }
    },
    test(fn,delay){
        
    },
    initPdfList(){
        this.$http.get(`/file/getAllPdf?type=${2}&pageSize=${10}&pageNumber=${1}`
                ).then(res=>{
                     res.forEach(item=>{
                        let obj = {
                            title : item.title,
                            date:item.yybh.slice(0,4)+'-'+item.yybh.slice(4,6)+'-'+item.yybh.slice(6,8),
                            type:1,
                            pdfId:item.pdfId||''
                        }
                         this.infoarrTypeOne.push(obj)
                    })
                    this.infoarr = this.infoarrTypeOne
                })
        this.$http.get(`/file/getAllPdf?type=${1}&pageSize=${10}&pageNumber=${1}`
                ).then(res=>{
                     res.forEach(item=>{
                        let obj = {
                            title : item.title,
                            date:item.yybh.slice(0,4)+'-'+item.yybh.slice(4,6)+'-'+item.yybh.slice(6,8),
                            type:1,
                            pdfId:item.pdfId||''
                        }
                         this.infoarrTypenTwo.push(obj)
                    })
                })
         this.$http.get(`/file/getAllPdf?type=${3}&pageSize=${10}&pageNumber=${1}`
                ).then(res=>{
                     res.forEach(item=>{
                        let obj = {
                            title : item.title,
                            date:item.yybh.slice(0,4)+'-'+item.yybh.slice(4,6)+'-'+item.yybh.slice(6,8),
                            type:1,
                            pdfId:item.pdfId||''
                        }
                         this.infoarrTypenThree.push(obj)
                    })
                })
    },

    deletePdf(item){
        this.$http.get(`/file/deletePdf?wjxh=${item.pdfId}`).then(res=>{
            this.$message.success('删除成功');

            this.initPdfList()
        })
    }
    
    }
}
</script>

<style lang="scss" scoped>
.content{
    width: 1200px;
    margin-left: auto;
    margin-right: auto;
    .content-title{
        margin-top: 20px;
        height: 40px;
        line-height: 40px;
        background: #fff;
        width: 100%;
        color: #1d87d1;
        font-size: 20px;
        font-weight: 700;
         padding-left: 15px;
         display: flex;
         align-items: center;
        span{
          padding-left: 15px;
        }
    }
    
}
.label{
    width: 1200px;
    height: 700px;
    background: #fff;
    padding-left: 20px;
    padding-top: 20px;
    .file-click{
        width: 400px;
        height: 200px;
        border: 1px solid #d0d5da;
        background: #f0f1f4;
        label{
            width: 400px;
            height: 200px;
            cursor: pointer;
            display: block;
            line-height: 200px;
            text-align: center;
        }
    }
    .showpdf{
    height: 450px;
    width: 100%;
    
    margin-top: 20px;
     .infotable{
         
         width: 1160px;
        
         box-sizing:border-box;
         height: 450px;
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
                 box-sizing:border-box;
                 line-height:38px;
                 font-size:14px;
                 float: left;
             }
             .item-active{
               color: #1d87d1;
                background: #fff;
                 border-top: 2px solid #1d87d1;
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
             }
             .isactive{
                 border:none
             }
     }
}
}

.form-box{
    margin-top: 20px;
    width: 1200px;
    .form-item{
        background-color: #fff;
        border-bottom: 1px dashed #d0d5da;
        display: flex;
        align-items: center;
        height: 45px;
        width: 100%;
    .input-item{
        float: left;
        width: 400px;
        height: 100%;
        display: flex;
        align-items: center;
        
        overflow: hidden;
        label,span{
            width: 93px;
            padding: 0 6px;
            height: 34px;
           line-height: 34px;
            font-size: 14px;
            color: #333;
            text-align: right;
           float: left;
          white-space: nowrap;
          overflow: hidden;
        }
        input{
            width: 240px;
            height: 34px;
            border-radius: 2px;
            border: 1px solid #d0d5da;
            float: left;
            padding: 10px;
            box-sizing: border-box;
            position: relative;
           outline: none;
        }
      }
    }
}
.upload-file {
  display: none;
}
::v-deep .v-input{
    height: 34px;
     width: 240px !important;
     padding: 0px;
     margin: 0px;
  
}
::v-deep .v-text-field.v-text-field--solo:not(.v-text-field--solo-flat) > .v-input__control > .v-input__slot{
    box-shadow: none;
}
::v-deep .v-text-field.v-text-field--solo .v-input__control{
   min-height: 34px;
    width: 240px;
}
::v-deep  .v-input__control{
        height: 34px !important;
         width: 240px !important;
    }
::v-deep .v-input__slot{
    height: 34px !important;
     width: 240px;
     border-radius: 0px;
}
::v-deep .v-input__slot{
    border: 1px solid #e2e2e2;
}
::v-deep .v-messages theme--light{
    display: none;
}
::v-deep .v-input__append-inner{
    margin-top: 5px !important;
   
}
</style>