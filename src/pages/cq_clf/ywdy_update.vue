<template>
    <div class='content'>
        <!-- <div class='title'>请提交材料</div> -->
        <div  >
        <div class='info-box'>
            <div class='info-box-item'>
                <div class='info-title'><span></span>业务定义上传</div>
                <div class='info-file'>
                     <div class='input' v-if="fileFirstName==''">
                         <label for='shuju'></label>
                         <input  type="file" id="shuju"
                            @change="uploadFileExcel($event)"
                            accept=".csv,.fcy, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" 
                             />
                     </div>
                    <div class='upload-file' v-if="fileFirstName==''"  >
                        <img src="../../assets/add.png" alt />
                    </div>
                    <div class='upload-file' v-if="fileFirstName!=''" @click='dialog=true'>
                        <img src="../../assets/excel.jpg" alt />
                        <!-- <img class='delete-img' src='../../assets/delete.png' /> -->
                        <div class='file-title'>{{fileFirstName}}</div>
                    </div>
                </div>
            </div>
         
            
        </div>
        <div class='button-box'>
            <v-btn   class="bit-button px-2 mx-2" x-large min-width="90" dark color="#FF9652" @click='uploadNew' >
            业务定义上传            
            </v-btn>
        </div>
        </div>

    
      <v-dialog v-model="dialog" max-width="290">
          <v-list>
              <v-list-item-group color="primary">
                   <v-list-item style="relative">
                        <input
                        @change="uploadFileExcel($event)"
                       accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" 
                        type="file"
                        title
                        class="upload-filet"
                        ref="inputer"
                        multiple
                        />
                        
                        <v-list-item-icon>
                        <v-icon>mdi-folder-image</v-icon>
                        </v-list-item-icon>
                        <v-list-item-content>
                        <v-list-item-title>
                            <v-list-item-title>业务定义重传</v-list-item-title>
                        </v-list-item-title>
                        </v-list-item-content>
                    </v-list-item>
              </v-list-item-group>
          </v-list>
      </v-dialog>


     
    </div>
</template>

<script>
export default {
    name:'ywdy_update',
    data(){
        return{
            fileFirstName:'',
            fileSecondName:'',
            fileThirdName:'',
            ywbh:'',
            zh:{kfqy:'',text:''},
            dialog:false,
            fileBI:null,
            companyInfo:{zjhm:''},
            autocompleteList:[],
          
        }
    },
    async mounted() {
        this.ywxh = this.$route.query.ywxh;
        this.ywdy = await this.$api.getYwdy({ ywmcxh: this.ywxh });
        this.ywbh = await this.$http.post('/v2/business/cq/getYwbh',{ywdyxh:this.ywxh,ywxlxh:this.ywxh})
        this.show = true
        
    },
    methods:{ 
        dwQuery(v) {
            this.autocompleteList = this.$http.post("/organization/query", {dwqch: v})
            return  this.autocompleteList
        },
        autocompleteChange(e){
           this.autocompleteList.then(res=>{
                res.forEach(item=>{
                    if(item.dwxh == e) {
                        this.companyInfo = item
                    }
                })
           })
        },
        //测试一下文件下载
        fileExport(){
            this.$http.get('/file/getExcel?wjxh='+93154).then(res=>{
                console.log(res)
                if(res.excelDate!=null&&res.excelDate!=undefined){
                    this.saveData(res.excelDate,res.fileName)
                }else{
                    this.$message.error('导出文件失败')
                }
            })
        },
        async uploadNew(){
            if(this.fileBI==null||this.fileBI==undefined){this.$message.error("请先选择业务定义数据"); return false}
            if(this.fileBI==''){this.$message.error("请等待后台解析资料完毕"); return false}
            await this.$http.post('/ywdy/createYwdy',{ywbh:this.ywbh,wjxh:this.fileBI})
            this.$router.push({path:'/detail_update_ywdy',query:{ywbh :this.ywbh,ywxh:this.ywxh}})
               
        },
        saveData(data, filename) {
              let byteString = atob(data); //base64 解码
              let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
              let intArray = new Uint8Array(arrayBuffer); //创建视图
                for (let i = 0; i < byteString.length; i++) {
                    intArray[i] = byteString.charCodeAt(i);
                }
              let blob =  new Blob([intArray],{type: "application/vnd.ms-excel;charset=utf-8;"})
              let objectUrl = URL.createObjectURL(blob);
              let aLink =  document.createElement('a');//新添加的  尝试
              let evt = document.createEvent("HTMLEvents");
              evt.initEvent("click",true,true);
              aLink.download = filename;//新添加的  尝试
              aLink.href=objectUrl;
              aLink.click() 
              document.body.removeChild(aLink)
        },
        //新增一个excel文件上传功能
        uploadFileExcel(e){
            
            let that = this
            let file = Array.from(e.target.files)[0]
        
            if(file.name.toUpperCase().indexOf(".FCY")>0 || file.type.split("/")[1].indexOf('sheet')!=-1||file.type.split("/")[1].indexOf('excel')!=-1){
                   this.$loading.show()
                   let fileType =''
                   let fileFirstName =  file.name
                   this.fileFirstName = fileFirstName
                    
                  
                
                   this.fileBI = ''
                   if(file.type=='application/vnd.ms-excel'){
                       fileType='xls'
                   }else{
                       fileType='xlsx'
                    }
                    
                    let inpos=fileFirstName.toUpperCase().indexOf(".FCY");
                                    
                    if (inpos>0)
                    {
                      fileType="mdb";              
                      fileFirstName=fileFirstName.substring(0,inpos)+".mdb";
                    }
                    
                   this.dialog =false
                   let reader = new FileReader();
                   reader.readAsDataURL(file);    // 解析成base64格式
                   reader.onload = function () { 
                     that.$http.post('/file/excelUpload',{
                         excelDate:this.result.split('base64,')[1],
                         fileName:fileFirstName,
                         suffix:fileType
                     }).then(res=>{
                        that.$loading.hide()
                        that.fileBI =res.wjxh
                     })
                   }
            }else{
              this.$message.error("上传格式不正确.014MDX");
            }
        },
        uploadFile1(e){
            let file =Array.from(e.target.files)[0]
            this.fileFirstName =  file.name
            if(file.type.split("/")[1].indexOf('sheet')!=-1||file.type.split("/")[1].indexOf('excel')!=-1){
                   this.fileBI = Array.from(e.target.files)[0]
                   this.fileFirstName =  this.fileBI.name
                   this.dialog =false
            }else{
              this.$message.error("上传格式不正确.014MDX");
            }
            
        },
        uploadFile2(e){
            let file = Array.from(e.target.files)[0]
            
            if(file.type.split("/")[1].indexOf('sheet')!=-1||file.type.split("/")[1].indexOf('excel')!=-1){
                this.fileSecondName =  file.name
            }else{
                this.$message.error("上传格式不正确.014MDX");
            }
        },
        uploadFile3(e){
            let file = Array.from(e.target.files)[0]
            
            if(file.type.split("/")[1].indexOf('sheet')!=-1||file.type.split("/")[1].indexOf('excel')!=-1){
                this.fileThirdName =  file.name
            }else{
                this.$message.error("上传格式不正确.014MDX");
            }
        },
    },
   
}
</script>

<style lang="scss" scoped>
.content{
    width: 100%;
    height: 100%;
    padding-top: 20px;
    box-sizing: border-box;
    .title{
        width: 100%;
        height: 30px;
        line-height: 30px;
        font-size: 16px;
        text-align: center;


    }
    .info-box{
       
        width: 100%;
        
        .info-box-item{
           
            width: 100%;
            padding-left: 20px;
            box-sizing: border-box;
            .info-title{
                width: 100%;
                height: 24px;
                span{
                      display: inline-block;
                      width: 6px;
                      
                      height: 13px;
                      background-color: #FFB25A;
                      margin-right: 8px;
                }
            }
            .info-file{
                padding: 12px;
              
                height: 126px;
                box-sizing: border-box;
                position: relative;
                .input{
                    position: absolute;
                    z-index: 1;
                    left: 12px;
                    top: 12px;
                    width: 102px;
                    height: 102px;
                    background: none;
                    cursor: pointer;
                    input{
                        display: none;
                    }
                    label{
                        display: inline-block;
                        width: 100%;
                        height: 100%;
                       cursor: pointer;
                    }
                }
                .upload-file {
                    width: 102px ;
                    height: 102px ;
                    border: 1px dashed #8a8a8a;
                    padding-top: 0px ;
                    box-sizing: border-box;
                    margin-top: 0px ;
                    border-radius: 10px;
                    position: relative;
                    cursor: pointer;
                   img{
                        width: 100px ;
                        height: 100px ;
                   }
                   .file-title{
                       position: absolute;
                       bottom: -30px;
                       left: -10px;
                       height: 30px;
                       text-align: left;
                       font-size: 16px;
                       line-height: 30px;
                       width: 200px;
                       overflow:hidden;
                       text-overflow:ellipsis;
                        white-space:nowrap;
                      
                       margin-left: 10px;
                     
                   }
                   .delete-img{
                        position: absolute;
                        top:-15px;
                        right: -15px;
                        width: 30px;
                        height: 30px;
                        cursor: pointer;
                   }
                  
                  }
            }
        }
       
    }
    .button-box{
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 20px;
    }
}
.ps__rail-x {
  display: block;
  z-index: 99!important; /*大于fixed table 的z-index*/
}
.aaa{
  color:#3b8347;
  border: solid 1px #d1d4d6;
  text-align: center;
  background-color: #f56839;
  overflow-x: hidden;
}
.chaoChu{
  white-space: nowrap;
  overflow-x: scroll;
}
.chaoChu_col{
  display:inline-block;
  width: 100px;
  margin-right: 10px;
  margin-top: 12px;
}
.topClass{
  margin-top:-15px;
}
.choosedFang{
  background-color: #f1f2f3;
}
.neibu_col{
  position: relative;
  top: 0;
  height:100%;
  overflow-x: scroll;
  white-space: nowrap;
  padding: 0;
}


.classCard{
  /* background-color: #007ae1!important;
  color: #000; */
  width: 100px;
  height: 26px;
}
.classCardWu{
  width: 100px;
  height: 26px;
  background-color: #EAE9E8!important;
  border: dashed 1px #ABF1CA;
}
.classCardWu2{
  width: 100px;
  height: 26px;
}
.spanZi{
  position: absolute;
  top:0;
  bottom: 0%;
  left: 0;
  right: 0%;
  z-index: 4;
  font-weight: bold;
  color: #313131;
}
.spanZuoShang{
  position: absolute;
  top:0;
  bottom: 50%;
  left: 0;
  right: 50%;
  background-color: #FFE7CD!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanZuoXia{
  position: absolute;
  top:50%;
  bottom: 0;
  left: 0;
  right: 50%;
  background-color: #F67B74!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanZuoXia2{
  position: absolute;
  top:50%;
  bottom: 0;
  left: 0;
  right: 50%;
  background-color: #FE9680!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanYouShang{
  position: absolute;
  top:0;
  bottom: 50%;
  left: 50%;
  right: 0;
  background-color:#FFE67B!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanYouXia{
  position: absolute;
  top:50%;
  bottom: 0%;
  left: 50%;
  right: 0;
  background-color: #7BB3F7!important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanIcon{
  position: absolute;
  left: 0%;
  z-index: 5
}
#bbb{
  padding: 0;
  /* margin-top: 15.9px; */
  margin-left: 10px;
  /*  */
  height: 50px;
}
.v-input__control{
  display: inline;
}
.v-input__slot{
  display: inline;
}
.checkBox{
  display: inline;
}

.page-loupanbiao{
    width: 100%;
    height: 100%;
    overflow-x: hidden;
}
.tip-div{
    padding:0 16px;
    padding-bottom: 12px;
    text-align: center;
    line-height: 20px;
    span{
        display: block;
    }
}


//弹出框样式
.upload-filet {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
}

::v-deep .v-text-field__details{
    display: none;
} 
</style>