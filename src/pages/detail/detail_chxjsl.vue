<template>
    <div class='page-detail'  ref="pageDetail">
        <v-tabs
        v-model="tab"
        center-active left
        @change='tabchange'
        >
        <v-tabs-slider color="#F6844A"></v-tabs-slider>
        <v-tab   :value='0'>
					<span>业务</span>
				</v-tab>
         <v-tab  :value='1'>
					<span>开发企业</span>
				</v-tab>
         <v-tab  :value='2'>
					<span>楼盘表</span>
				</v-tab>
         <v-tab  :value='3'>
					<span>附件资料</span>
				</v-tab>
        </v-tabs>
        <div class='tab-iten-box'>
          <div class='tab-content' v-show="tab==0">
            <v-form ref="submitform" lazy-validation>
						<v-card outlined>
					      <v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="业务编号" 
										v-model="ywbht"
									></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="业务大类名称" 
										value="测绘成果备案新建"
									></bit-input>
								    </v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="业务细类名称" 
										value="申请"
									>
                  </bit-input>
                  	</v-col>
                    	<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  	<bit-input
										auto-grow 
										label="项目名称" 
										value="申请"
                    v-model='submitInfo.xmmc'
                    :rules="formRules.NOEmpty"
                
									></bit-input>
                      </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  	<bit-input
										auto-grow 
										label="建设工程规划许可证号" 
										value="申请"
                   
                    v-model='submitInfo.jsgcghxkzh'
                    :rules="formRules.NOEmpty"
									  ></bit-input>
                    </v-col> -->
							    </v-row>
							</v-card-text>
						</v-card>
            </v-form>
					</div>

          <div class='tab-content' v-if="tab==1">
						<v-card outlined>
					        <v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="开发企业名称" 
										v-model="kaifaqiye.grqch"
									></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="开发企业证件号码" 
										v-model="kaifaqiye.zjhm"
									></bit-input>
								    </v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="开发企业证件种类" 
										v-model="kaifaqiye.zjlb"
									></bit-input>
									</v-col>
							    </v-row>
							</v-card-text>
						</v-card>
					</div>
           
           <div class='tab-contenttwo' v-if="tab==2">
             <v-row class="pa-0 ma-0" v-for='(item,i) in zhlist' :key="i+'loupan'">
								<lpb type="read" :data="$bit.housesGroupFn(item.hlist)" tip="点击房号可查看详细" :tipzd="tipzd"></lpb>
							</v-row>
           </div>

          <div class='content' v-if="tab==3">
						 <div class='info-box-item'>
							<div class='info-title'><span></span>测绘数据上传</div>
							<div class='info-file'>
								<div class='upload-file' >
									<img src="../../assets/excel.jpg" alt @click='exportExclefILE' />
									<div class='file-title' >{{wjxh.wjmc}}</div>
								</div>
							</div>
              </div>
					</div>	
        </div>
        <div class='bottom-button'>
		  	  <div v-if='ywxh==15761'>
        
          <v-btn  class="bit-button px-2 mx-2" x-large min-width="90" depressed @click='submitEncodeed' v-if='isTongLing'>
                    赋码
          </v-btn>
          <v-btn  class="bit-button px-2 mx-2" x-large min-width="90" dark color="#FF9652" @click='submitNem'>
                    提交管理部门审核
          </v-btn>
         
		      </div>  
		    </div>

        

          
    </div>
</template>

<script>

import Vue from 'vue';
import VueTouch from 'vue-touch'
Vue.use(VueTouch, {name: 'v-touch'})
import animate from 'animate.css'
Vue.use(animate)
import { getZjList } from "@/common/getZjList";
import { formRules } from '@/common/validate-rules.js';
import lpb from '@/components/modules/lpb.vue'
export default {
    name:"detail_chxjsl",
    components: {
        lpb
			},
    data(){
        return{
            formRules,
            tab:'开发企业',
			      ywbh:'',
           
            yjnr:"",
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
            startPos:{
            x:null,
            y:null,
            time:null
            },
           ifChangeDanyuan:true,
           

			ywbht:"",
 
			dialogFWXX:false,
			infoObJ:{
				zl:"",
				fwlx:"",
				fwxz:'',
				ghyt:''
			},
			kaifaqiye:{
                grqch:"",
                zjhm:'',
                zjlb:'',
            },
      hdxh:'',
      showSubmitBtn:false,
      wjxh:{},
       
      submitInfo:{},
      isTongLing: window.baseConfig.versionType.indexOf('铜陵')!=-1,
       ywxh:'',
       zhlist:[],

       tipzd:[{
				zd:'fbm',
				text:'登记单元代码'
			},{
				zd:'zl',
				text:'户坐落'
			},{
				zd:'jzjg',
				text:'建筑结构'
			},{
				zd:'ghyt',
				text:'规划用途',
			},{
				zd:'fwlx',
				text:'房屋类型',
			},{
				zd:'fwxz',
				text:'房屋性质',
			},{
				zd:'jzmj',
				text:'建筑面积',
			},
      {
				zd:'tnjzmj',
				text:'套内建筑面积',
			},
      ]
      }
      
     
      
    },
	
	 mounted(){
    this.$loading.show()
	  this.ywbht = this.$route.query.ywbh
    this.ywxh = this.$route.query.ywxh
    
	  this.getDetailDataFn()
    this.initExcel(this.ywbht)
	},
    methods:{
    initExcel(ywbh){
      this.$http.post('/chcgba/ywsjwjhx',{
        ywbh:ywbh
      }).then(res=>{
        console.log(res)
         this.wjxh = res[0]
         
      })
    },
    //将数据提交给管理部门
    async submitNem(){
      let that =this
      if(this.$refs.submitform.validate()){
        this.$http.post('/chcgba/vilidateChBdcdyh',{
            ywxh:this.hdxh,
            ywbh:this.ywbht
            }).then(res=>{
              that.$http.post('/workflow/submit',{
                yijian:'同意',
                hdxh:that.hdxh,
                ywbh:that.ywbht
                }).then(res=>{
                that.$message.success("提交成功")
                that.$router.push('/index')
                })
            })
       
      }else{
        this.tab =  0
        this.$message.error('必填信息未填写，或格式错误')
      }
      
       
       
    },
     exportExclefILE(){
       
       if(this.wjxh.wjxh!=undefined){}else{

       }
            this.$http.get('/file/getExcel?wjxh='+this.wjxh.wjxh).then(res=>{
                console.log(res)
                if(res.excelDate!=null&&res.excelDate!=undefined){
                  this.saveData(res.excelDate,res.fileName)
                }else{
                    this.$message.error('导出文件失败')
                }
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
    //赋码方法
    submitEncodeed(){
      this.$http.post('/chcgba/chcgfm',{
         ywxh:this.hdxh,
         ywbh:this.ywbht
       }).then(res=>{
         this.$message.success('以完成赋码,请提交管理部门')
      })
    },
		tabchange(e){
      console.log(e)
			if(e==2){
				this.btnTypeFn()
			}
		},
    mouseEvent(event){
      event.preventDefault()
    },

    showInfo(item){
      this.infoObJ = item
			this.dialogFWXX =true
		},
    
		 getDetailDataFn() {
            this.listData= []
            this.$api.queryDetailData({ ywbh: this.ywbht }).then(res=>{
				    this.kaifaqiye = res.jd_gr[0]
            this.zhlist = res.jd_f.zhlist
            this.hdxh = res.ywxh
            this.ishow = true
            this.$loading.hide()

            this.$refs.submitform.validate()
              
            })
			
        },
        
		btnTypeFn(){
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
        
					// this.carouselHeight = this.$refs.loupanbiaoDiv.offsetHeight  -  this.$refs.topDiv.offsetHeight  ;
           },0)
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
        getAngle(angx, angy) {
            return Math.atan2(angy, angx) * 180 / Math.PI;
        },
         getDirection(startx, starty, endx, endy) {
            var angx = endx - startx;
            var angy = endy - starty;
            var result = 0; //默认标记没有滑动
            //如果滑动距离太短
            if (Math.abs(angx) < 2 && Math.abs(angy) < 2) {
                return result;
            }
            var angle = this.getAngle(angx, angy);
            if (angle >= -135 && angle <= -45) {
                console.log("向上");
                result = 1; //向上
            } else if (angle > 45 && angle < 135) {
                console.log("向下");
                result = 2; //向下
            } else if ((angle >= 135 && angle <= 180) || (angle >= -180 && angle < -135)) {
                console.log("向左");
                // if(this.ifChangeDanyuan == true){//向左滑到底切换单元
                //   this.add();
                // }
            } else if (angle >= -45 && angle <= 45) {
                console.log("向右");
                // if(this.ifChangeDanyuan == true){//向右滑到底切换单元
                //   this.reduce();
                // }
            }
            return result;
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
    }
}
</script>

<style lang="scss" scoped>
::v-deep .tab-iten-box{overflow-y: auto;}
.page-detail{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    height:calc(100% - 60px);
	
}
.bottom-button{
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 4;
    background: rgba(255, 255, 255, 0.9);
    box-sizing: border-box;
    border-top: 1px solid rgba(0, 0, 0, 0.02);
	height: 60px;
	
	div{
		width: 100%;
		height: 100%;
		text-align: center;
		line-height: 60px;
	}
}



.tab-content{
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
  padding: 0 10px;
}
.tab-contenttwo{
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	height: 100% ;
	width: 100%;
  padding: 0 10px;
}

//楼盘表样式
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
  cursor: pointer;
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


::v-deep .no-gutters{
	height: calc(100% -140px);
	padding: 0px;
}
::v-deep .v-window-item{
	height: 100%;
	padding: 0px !important;
}
::v-deep .v-window__container{
	overflow-y: hidden !important;
	padding: 0px !important;
}
::v-deep .container{
	padding: 0px !important;
}
//楼盘表样式结束

//文件列表样式

        
        .info-box-item{
            height: 172px;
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
                    z-index: 10;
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
        
    
.v-tab--active{
			background-color: #FFF2E8!important;
			color:#F6844A!important;
		}
.tab-iten-box{
  height: calc(100% - 140px);
  margin-top: 5px;
  border-top:2px solid  rgba(0, 0, 0, 0.12); ;
  padding-top: 5px;
}
</style>