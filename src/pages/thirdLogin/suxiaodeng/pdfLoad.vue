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
                     <span>文件类型:</span>
                     <v-select    :items="items"  item-text="text" item-value="value"  v-model='select'></v-select>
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
         </div>
         <img :src="'data:image/png;base64,'+base645"/>
        
    </div>
</template>

<script>
export default {
    name:'pdfload',
    data(){
        return{
            items: [{text:'政策法规',value:2},{text:'通知公告',value:1}],
            notBlank:'',
            select:null,
            base645:""
        }
        
    },
    methods:{
      uploadFile1(e) {
      let v = e.target.files[0];
      let type = v.type.split("/")[1];
      let that = this
        if( type != "pdf"){
             this.$message.error("上传格式不正确.014MDX");
        }else if(this.notBlank==''){
            this.$message.error("请输入文章标题");
        }else if(!this.select){
            this.$message.error("请选择文章类型");
        }
        else{
             let reader = new FileReader();
            reader.readAsDataURL(v);
            reader.onload = async function () {
            let valueUrl = this.result.split(',')[1];
            that.base645 =this.result.split(',')[1]
            console.log( that.base645 )
              that.$http
                .post("/file/pdfUpload", {
                type:that.select,
                title:that.notBlank,
                pdfData:valueUrl
                }).then(res=>{
                    
                })
            }
        }
    },
    ceshiCLICK(){
        console.log('aaaa')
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
    height: 500px;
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
        justify-content: center;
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
</style>