<template>
    <div class='content'>
        <!-- <div class='title'>请提交材料</div> -->
        <div  v-if='!ishow'>
        <div class='info-box'>
            <div class='info-box-item info-box-item-first'>
                <div class='info-title'><span></span>开发企业</div>
                <div>
                    <v-row class="pa-0 ma-0">
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-autocomplete required  label="开发企业" v-model="zh.kfqy" select :items="dwQuery" :text="zh.text"
					                 @change='autocompleteChange' item-text="dwqch" item-value="dwxh"  auto-grow></bit-autocomplete>
						</v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="开发企业证件类别" 
										v-model="companyInfo.zjlb"
									></bit-input>
						</v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="开发企业证件号码" 
										v-model="companyInfo.zjhm"
									></bit-input>
						</v-col>
                    </v-row>
                </div>
            </div>
            <div class='info-box-item'>
                <div class='info-title'><span></span>测绘数据上传</div>
               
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
             <!-- <div class='info-box-item'>
                <div class='info-title'><span></span>测绘数据上传</div>
                <div class='info-file'>
                    <div class='input' v-if="fileSecondName==''">
                         <label for='shuju2'></label>
                         <input  type="file" id="shuju2"
                            @change="uploadFile2($event)" />
                     </div>
                    <div class='upload-file' v-if="fileSecondName==''">
                        <img src="../../assets/add.png" alt />
                    </div>
                    <div class='upload-file' v-if="fileSecondName!=''">
                        <img src="../../assets/upzip.jpg" alt />
                        <img class='delete-img' src='../../assets/delete.png' />
                        <div class='file-title'>{{fileSecondName}}</div>
                    </div>
                </div>
            </div>
             <div class='info-box-item'>
                <div class='info-title'><span></span>测绘数据上传</div>
                <div class='info-file'>
                    <div class='input' v-if="fileThirdName==''">
                         <label for='shuju3'></label>
                         <input  type="file" id="shuju3"
                            @change="uploadFile3($event)" />
                     </div>
                    <div class='upload-file' v-if="fileThirdName==''">
                        <img src="../../assets/add.png" alt />
                    </div>
                    <div class='upload-file' v-if="fileThirdName!=''">
                        <img src="../../assets/upzip.jpg" alt />
                        <img class='delete-img' src='../../assets/delete.png' />
                        <div class='file-title'>{{fileThirdName}}</div>
                    </div>
                </div>
            </div> -->
            
        </div>
        <div class='button-box'>
            <!-- <v-btn   class="bit-button px-2 mx-2" x-large min-width="90" color="darken-1"  @click='getDetailDataFn'>
            图表预览
          </v-btn> -->
            <v-btn   class="bit-button px-2 mx-2" x-large min-width="90" dark color="#FF9652" @click='uploadNew' >
    		测绘新建			
    		</v-btn>
            
        </div>
        </div>

        <!-- 楼盘表预览 -->
        <div v-if='ishow' style='height:100%;width:100%' ref="loupanbiaoDiv">
            <v-container style="text-align: center;padding:0px;">
                 <v-container ref="topDiv">
                     <v-card>
                         <v-row  no-gutters class="pa-2" align="center" justify="center"  cols="12" style="">
              <!-- {{ZXH}}幢 -->新建楼盘信息
                          </v-row>
                          <v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
                          <v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
                               <v-col  class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
                                    楼层
                              </v-col>
                               <v-col>
                                  <v-btn fab @click="moveLeft" x-small color="#77b5e9">
                                      <v-icon color="#fff">mdi-chevron-left</v-icon>
                                  </v-btn>
                                  <v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
                                      <v-icon color="#fff">mdi-chevron-double-left</v-icon>
                                  </v-btn>
                               </v-col>
                               <v-col  class="pa-3" cols="4">
                                  一单元
                                </v-col>
                               <v-col>
                                   <v-btn fab @click="moveRight" x-small color="#77b5e9">
                                      <v-icon color="#fff">mdi-chevron-right</v-icon>
                                   </v-btn>
                                   <v-btn fab @click="add" x-small color="#77b5e9" v-if="listData.length > 1">
                                       <v-icon color="#fff">mdi-chevron-double-right</v-icon>
                                   </v-btn>
                                </v-col>
                          </v-row>
                          </v-touch>
                     </v-card>
                 </v-container>
                 <v-carousel v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false" :height="carouselHeight" >
                    <v-carousel-item v-for="(items1,index1) in listData" :key="index1">
                        <v-container  v-fixed-scroll="test" no-gutters style="height:100%;overflow-y: hidden;">
                        <v-row id="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
                            <v-col cols="3" style="border: solid 1px #d1d4d6;">
                            <v-col style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1">{{items1.h[0].qsc}}层</v-col><!-- 层号 -->
                            </v-col>
                            <v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)" cols="9" style="">
                            <v-col id="bbb" align="start" justify="center" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
                                <div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
                                <v-card class="classCardWu2"  justify="center"  align="center">
                                    <span class="spanZi">{{items2.fh}}</span>
                                </v-card>
                                </div>
                            </v-col>
                            </v-col>
                        </v-row>
                        </v-container>
                    </v-carousel-item>
            </v-carousel>
            </v-container>
            <div style='text-align:center'>
             <v-btn   class="bit-button px-2 mx-2" x-large min-width="90" color="darken-1"  @click='ishow=false' >
            文件上传
          </v-btn>
            <v-btn   class="bit-button px-2 mx-2" x-large min-width="90" dark color="#FF9652" @click='uploadNew'>
    							测绘新建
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
                            <v-list-item-title>重传测绘数据</v-list-item-title>
                        </v-list-item-title>
                        </v-list-item-content>
                    </v-list-item>
              </v-list-item-group>
          </v-list>
      </v-dialog>


      <v-dialog v-model="dialogFWXX" scrollable max-width="90%">
            <v-card>
              <v-card-title>房屋信息</v-card-title>
              <v-divider></v-divider>
              <v-card-text style="height: 300px;">
                <v-radio-group  column>
                
                   <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                      <v-col cols="5" class="text-left">
                      登记单元代码：
                      </v-col>
                      <v-col cols="7" class="text-right">
                     测试名称5
                      </v-col>
                  </v-row>
                    <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                      <v-col cols="5" class="text-left">
                      坐落：
                      </v-col>
                      <v-col cols="7" class="text-right">
                     测试名称5
                      </v-col>
                  </v-row>
                   <v-row v style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                      <v-col cols="5" class="text-left">
                      建筑结构：
                      </v-col>
                      <v-col cols="7" class="text-right">
                     试名称测3
                      </v-col>
                  </v-row>
                   <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                      <v-col cols="5" class="text-left">
                      规划用途：
                      </v-col>
                      <v-col cols="7" class="text-right">
                     测试名称4
                      </v-col>
                  </v-row>
                   <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                      <v-col cols="5" class="text-left">
                      房屋类型：
                      </v-col>
                      <v-col cols="7" class="text-right">
                     测试名称5
                      </v-col>
                  </v-row>
                   <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                      <v-col cols="5" class="text-left">
                      户型结构：
                      </v-col>
                      <v-col cols="7" class="text-right">
                     测试名称6
                      </v-col>
                  </v-row>
                   <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                      <v-col cols="5" class="text-left">
                      建筑面积：
                      </v-col>
                      <v-col cols="7" class="text-right">
                     测试名称7
                      </v-col>
                  </v-row>
                   <v-row  style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                      <v-col cols="5" class="text-left">
                      套内建筑面积：
                      </v-col>
                      <v-col cols="7" class="text-right">
                     测试名称8
                      </v-col>
                  </v-row>
                 
                </v-radio-group>
              </v-card-text>
              <v-divider></v-divider>
              <v-card-actions>
               
                <v-btn color="blue darken-1" text @click="dialogFWXX = false">确定</v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
    </div>
</template>

<script>
import Vue from 'vue';
import VueTouch from 'vue-touch'
Vue.use(VueTouch, {name: 'v-touch'})
import animate from 'animate.css'
Vue.use(animate)
export default {
    name:'detail_chxj',
    data(){
        return{
            listData:[],
            carouselModel: 0,
            zlName:'',
            animateIn:'',
            animateOut:'',
            danyuanIndex:0,
            danYuanHao:0,
            carouselHeight:'',

            endPos:{
                x:null,
                y:null,
                timeStemp:null
          },
           ifChangeDanyuan:true,
            ishow:false,
            fileFirstName:'',
            fileSecondName:'',
            fileThirdName:'',

            ywbh:'',
            kfqySHUZHU:[
                {text:'开发企业1',value:'cc'}
            ],
           zh:{
               kfqy:'',
               text:''
           },

           dialog:false,
           dialogFWXX:false,
           ywbht:'',

           fileBI:null,

           companyInfo:{
               zjhm:''
           },

           autocompleteList:[]
        }
    },
    mounted(){
       
    //    this.listData = this.$bit.housesGroupFn(res.lpb).dy;
    //     this.danYuanHao = this.listData[this.danyuanIndex].dy;
        
        
        // if( this.ywbht!==''&&this.ywbht!=undefined){
        //     this.getDetailDataFn()
        // }
    },
    methods:{ 
         getDetailDataFn() {
             this.$loading.show()
              this.listData= []
              this.$api.queryDetailData({ ywbh: this.ywbht }).then(res=>{
                let arr = res.jd_f.zhlist[0].hlist
                let obj ={
                    c:[]
                }
                let qsc = 10000
                let data =[]
                arr.forEach((item,index)=>{
                    if(qsc == 10000){
                         qsc = item.qsc
                         data.push(item)
                    }else if(item.qsc == qsc){
                         data.push(item)
                    } else {
                        let objtt = {
                            h:[]
                        }
                        data.forEach(item=>{
                            objtt.h.push(item)
                        })
                        obj.c.push(objtt)
                        qsc = item.qsc
                        data = []
                        data.push(item)
                    }
                   
                })
                let objttt = {
                            h:[]
                        }
                        data.forEach(item=>{
                            objttt.h.push(item)
                        })
                        obj.c.push(objttt)
               
               let objcc = {
                   c:[]
               }
               for(let i=0;i<obj.c.length;i++){
                   objcc.c.push(obj.c[obj.c.length-i-1])
               }
               this.listData.push(objcc)
               this.ishow = true
               this.btnTypeFn()
               this.$loading.hide()
            })
        },
       
        dwQuery(v) {
               
				this.autocompleteList = this.$http.post("/organization/query", {
					dwqch: v
				})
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
        btnTypeFn(){
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);

				this.carouselHeight = this.$refs.loupanbiaoDiv.offsetHeight  -  this.$refs.topDiv.offsetHeight-72;
           },0)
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
        uploadNew(){
             if(this.zh.kfqy== ''){ this.$message.error("请先选择开发企业"); return false}
             if(this.fileBI==null||this.fileBI==undefined){this.$message.error("请先选择测绘资料"); return false}
             if(this.fileBI==''){this.$message.error("请等待后台解析资料完毕"); return false}
                let form = {uploadFile:this.fileBI,ywxh:15761,syqr:this.zh.kfqy,ywbh:''}
                this.$http.post('/chcgba/chsjda',form).then(res=>{
                let aaa =location.href+'?ywbh='+ res.ywbh
                     this.$router.push({
                         path:'/detail_chxjsl',
                         query:{
                             ywbh :res.ywbh,
                             ywxh:15761,
                         }
                     })
               })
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
            let file = e.target.files[0]
		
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
            let file =e.target.files[0]
            this.fileFirstName =  file.name
            if(file.type.split("/")[1].indexOf('sheet')!=-1||file.type.split("/")[1].indexOf('excel')!=-1){
                   this.fileBI = e.target.files[0]
                   this.fileFirstName =  this.fileBI.name
                   this.dialog =false
            }else{
              this.$message.error("上传格式不正确.014MDX");
            }
            
        },
        uploadFile2(e){
            let file = e.target.files[0]
            
            if(file.type.split("/")[1].indexOf('sheet')!=-1||file.type.split("/")[1].indexOf('excel')!=-1){
                this.fileSecondName =  file.name
            }else{
                this.$message.error("上传格式不正确.014MDX");
            }
        },
        uploadFile3(e){
            let file = e.target.files[0]
            
            if(file.type.split("/")[1].indexOf('sheet')!=-1||file.type.split("/")[1].indexOf('excel')!=-1){
                this.fileThirdName =  file.name
            }else{
                this.$message.error("上传格式不正确.014MDX");
            }
        },
        

        //楼盘表方法
        add(){
        if(this.listData.length < 2){//单元数量少于2时，不切换
            return;
        }
        this.carouselModel++;

        this.animateIn = '';
        this.animateOut = '';
        if( (this.danyuanIndex + 1) == this.listData.length){
            this.danyuanIndex = 0;
        }else{
            this.danyuanIndex++;
        }
        this.danYuanHao = this.listData[this.danyuanIndex].dy;

        this.animateIn = 'animate__animated animate__rotateInDownRight';
        this.animateOut = 'animate__animated animate__rotateOutDownRight';
        this.visible = !this.visible;
        },

        moveLeft(){
            this.$refs.listScrollRef[this.danyuanIndex].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex].scrollLeft - 88;
        },
        moveRight(){
            this.$refs.listScrollRef[this.danyuanIndex].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex].scrollLeft + 88;
        },
        test() {
     
       },
       start (event) {
        let tabbarRef = this.$refs.tabbarRef;
        let touchS = event.targetTouches[0]; //touches数组对象获得屏幕上所有的touch，取第一个touch
        this.startPos.x = touchS.pageX;//取第一个touch的坐标值  
        this.startPos.y = touchS.pageY;//取第一个touch的坐标值  
        this.startPos.time = new Date();//取第一个touch的坐标值  
        },
        move (event) {
            //当屏幕有多个touch或者页面被缩放过，就不执行move操作
            if(event.targetTouches.length > 1 || event.scale && event.scale !== 1) return;
        },
        end (event) {
            let touchE = event.changedTouches[0];
            this.endPos.x = touchE.pageX; 
            this.endPos.y = touchE.pageY;
            this.endPos.timeStemp = new Date();
            let direction = this.getDirection(this.startPos.x, this.startPos.y, this.endPos.x, this.endPos.y);
        },
        listScroll($event) {               
            var _this = this                 
            this.ifChangeDanyuan = false;
            if ((parseInt($event.target.clientWidth) + parseInt($event.target.scrollLeft)) === parseInt($event.target.scrollWidth)) 
            {                  
                this.ifChangeDanyuan = true;
            }   
            if (parseInt($event.target.scrollLeft) === 0) 
            { 
                this.ifChangeDanyuan = true;
            }           
        },
         reduce(){
            if(this.listData.length < 2){//单元数量少于2时，不切换
                return;
            }
            
            if(this.carouselModel == 0){
                this.carouselModel = this.listData.length - 1;
            }else{
                this.carouselModel --;
            }
        
            
            this.animateIn = '';
            this.animateOut = '';
            if( this.danyuanIndex == 0){
                this.danyuanIndex = this.listData.length - 1;
            }else{
                this.danyuanIndex--;
            }
            this.danYuanHao = this.listData[this.danyuanIndex].dy;

            this.animateIn = 'animate__animated animate__rotateInDownLeft';
            this.animateOut = 'animate__animated animate__rotateOutDownLeft';
            this.visible = !this.visible;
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
                       text-align: center;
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