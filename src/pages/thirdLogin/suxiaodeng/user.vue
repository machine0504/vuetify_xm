<template>
  <div class="contenta">
    <div class='headerd'>
            <div class='box'>
                <div class='icon' @click='exit'></div>
                <div class='title' @click='exit'>
                   
                    <div class='two'>盐城市不动产登记网上“一窗办事”平台
                    <span></span></div>
                </div>
                <div class='back-button' @click='exit'><div class='img'></div>返回网站首页</div>
                <!-- <div class='right' @click='intext'>操作指南</div> -->
                <div class='right' @click='inuser'>用户中心</div>
                 <div class='right' @click='openWeb(3)'>操作指南</div>
                <div class='right'  @click='exitLogin'>退出登录</div>
            </div>
        </div>
    <div class='content-body'>
      <div class="one">
        <span class="welcome-word"> 欢迎您！ {{grInfo.grqch}} </span>
        <span>联系电话：{{grInfo.lxdh}}</span>
        <span>证件号码：{{grInfo.zjhm}}</span>
        <span >当前单位类型：{{userdwlb}}</span>
        <button class='button-s' v-if='false'   style='margin-top:12px;float:right' @click='showTabdw'>
          切换当前单位
          <div class='list-box'  >
          <div class='list-box-item' v-for='item in DwItems' :key='item.dwlb' @click="loginFn(item.grxh, item.dwlb)">
            {{item.dwlb}}-{{item.dwqch}}
            </div>
        </div>
          </button>
        
    </div>
    <div class='carouselView-box'>
       <div class='carouselView-left'>
         <v-btn fab @click="moveLeft" small color="#1d87d1">
                    <v-icon color="#fff">mdi-chevron-left</v-icon>
                  </v-btn>
       </div>
       <div class="carouselView">
         <div class='carouselView-content' ref="listScrollRef">
           <div class="item" v-for='item in imgdata' :key='item.text' @click='entenin(item)'>
             <div class="img">
               <img :src="item.img" />
             </div>
             <div class="text" >{{item.text}}</div>
           </div>
         </div>
       </div>
        <div class='carouselView-left'>
          <v-btn fab @click="moveRight" small color="#1d87d1">
                    <v-icon color="#fff">mdi-chevron-right</v-icon>
                  </v-btn>
        </div>
    </div>
   
    <div class="table-content">
      <div class="left">
        <div @click='checkTab(1)' class="item" :class="{ isInfoActive: isActive == '我的申请' }">
          <div class="img">
            <img v-if="isActive != '我的申请'" src="../../../assets/wdsq.png" />
            <img v-else src="../../../assets/shengqing-hover.png" />
          </div>
          <div class="infotext">我的申请</div>
        </div>

        <div class="item" @click='checkTab(2)' :class="{ isInfoActive: isActive == '我的电子证照' }">
          <img
            v-if="isActive != '我的电子证照'"
            src="../../../assets/zfxxcxlb.png"
          />
          <img v-else src="../../../assets/zfxxcxlb-hover.png" />
          <span>我的电子证照</span>
        </div>

        <div class="item"  :class="{ isInfoActive: isActive == '我的预约' }"  @click='checkTab(3)' >
          <img
            v-if="isActive != '我的预约'"
            src="../../../assets/sxddate1.png"
          />
          <img v-else src="../../../assets/sxddate.png" />
          <span>我的预约</span>
        </div>
      </div>
      <div class="right">
        <div class="right-first" v-if="isActive=='我的申请'">
          <div class="table">
            <v-data-table
              :headers="headers"
              :items="listData"
							:mobile-breakpoint="959"
							hide-default-footer
							fixed-header
							disable-pagination
							disable-filtering
							disable-sort
              class="elevation-1"
              no-data-text='无申请'
            >
              <!-- 业务名称 -->
					    <template v-slot:item.sjywmc="{ item }">
						    <span>{{nameExit(item.sjywmc)}}</span>
					    </template>
              <!-- 时间 -->
              <template v-slot:item.cjsj="{ item }">
                <span>{{$bit.bitDateFormat(item.cjsj)}}</span>
              </template>
             <template v-slot:item.btns="{ item }">
               <template >
								<!-- <button class='button-s button-cancel' v-if="item.hdmc == '申请'&&isFQR(item)"  @click="cancelFn(item)">取消</button> -->
								<button class='button-s button-cancel' v-if="lcArr.indexOf(item.hdmc)!=-1&&isFQR(item)&&(item.sjywmc.indexOf('抵(买卖)') == -1||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw!='是'))"  @click="revokeFn(item)">
                  撤件</button>
							</template>
              <button  class='button-s' style="margin-left: 5px;" @click="goProcessFn(item)">进度</button>
							<button class='button-s'  style="margin-left: 5px;" @click="goDetailFn(item)">详情</button>
              
             </template>
            </v-data-table>
          </div>
          <div class='page'>
            <div class='pagebutton margin-r' @click='changePageno(1)'>上一页</div>
            <div class='pageNumber'>{{pageData.currPageNo}}</div>
            <div class='pagebutton margin-l' @click='changePageno(2)'>下一页</div>
            <div class='page-input'>
              <span>到第</span>
              <input type='number' v-model='pageNo' />
              <div @click='toPageNo'>确定</div>
              <span>页</span>
            </div>
            <div class='total'>
              共<span>{{pageData.total}}</span>条
            </div>
          </div>
        </div>
        <div class='right-second' v-if="isActive=='我的电子证照'">
           <v-data-table
              :headers="imgHeaders"
              :items="cardImgArr"
							:mobile-breakpoint="959"
							hide-default-footer
							fixed-header
							disable-pagination
							disable-filtering
							disable-sort
              class="elevation-1"
              no-data-text='无电子证照'
            >
            <template v-slot:item.btns="{ item }">
              <button class='button-s'  style="margin-left: 5px;" @click="showCardImg(item)">查看</button>
            </template>
           </v-data-table>
          <div class='page'>
            <div  class='button-s' @click='getImgBase'>刷新</div>
          </div>
        </div>

        <div class='right-third' v-if="isActive=='我的预约'">
           <v-data-table
              :headers="imgHeaders"
							:mobile-breakpoint="959"
							hide-default-footer
							fixed-header
							disable-pagination
							disable-filtering
							disable-sort
              class="elevation-1"
              no-data-text='无预约信息'
            >
           </v-data-table>
        </div>
      </div>
    </div>
    </div>
    

    <!-- 展示证件照 -->
    <v-dialog v-model="showImg"  max-width="1000px">
      <div style='height:600px;background:#fff;display:flex;flex-flow: column' >
        <div class='dialog-title' >电子证照</div>
        <div class='dialog-img' v-if='!showImgBox' ref='pdfbox'>
          <div  :id="`demo_${uuid}`"  ></div>
        </div>
        <div class='dialog-img' v-else>
          <img :src="'data:image/png;base64,'+shouwImgSrc"   />
        </div>
        <div class='dialog-button'>
          <button @click='showImg=false'>确定</button>
        </div>
         
      </div>
    </v-dialog>
    
  </div>
</template>

<script>
import img1 from '../../../assets/zfxxcx.png'
import img2 from '../../../assets/bdcdj.png'
import img3 from '../../../assets/yuyue02.png'
import img4 from '../../../assets/yitihua.png'
import img5 from '../../../assets/fuwu-3.png'
import img6 from '../../../assets/xianfang.png'
import { nameExit } from '@/pages/apply/name';

import listHistoryFn from './list_history.js';

import {http_noLoadingAndErrorMsg} from '../../../common/http'

import Pdfh5 from 'pdfh5';
export default {
  name: "user",

  data() {
    return {
      uuid:this.$bit.uuid(),
      nameExit,
      isActive: "我的申请",
      imgdata:[ {img:img1,text:'不动产登记资料查询'},
                {img:img3,text:'预约'},
                {img:img2,text:'交房即发证(贷款)'},
                {img:img2,text:'交房即发证(全款)'},
                ],
      headers: [
					{ text: '创建时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj' },
					{ text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
					{ text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
					{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl' },
					{ text: '当前步骤', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hdmc' },
					{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '200px', value: 'btns' }
				],
      imgHeaders:[
          { text: '证件号码', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'bdcdjdydm' },
					{ text: '证件类型', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'certificateType' },
					{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '100px', value: 'btns' }
      ],
      yuyueHeaders:[
        { text: '预约人', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'bdcdjdydm' },
				{ text: '预约时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'certificateType' },
				{ text: '预约地点', align: 'center', sortable: false, class: 'bit-table-header', width: '100px', value: '' },
          
      ],
      listData:[],
      
      searchData:{
				grqch:'',
				dqdwlb:'',
				zjhm:'',
				zl:''
			},
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      pageData:{
				currPageNo: 1, //当前页
				pageSize: 10, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},

      pageNo:1,
      


      positionNumber:0,
      cardImgArr:[],
      cardList:['婚姻登记电子证照','营业执照','中华人民共和国房地产开发企业资质证书','中华人民共和国建筑工程施工许可证'
      ,'中华人民共和国居民身份证','建设工程规划许可证'],
      showImg:false,
      shouwImgSrc:'',
      showImgBox:false,
      isshowDIANZI:true,

      userdwlb:'',
      Maxright:0,
      DwItems:[],
      routerArr:[
        {text:'预告预抵押合并登记',router:'/list_qf',query:{ ywxh:17554},img:img5},
        {text:'不动产登记资料查询',router:'/user/myhouses',query:{ isSuxiaodeng:true},img:img1},
        {text:'预购商品房预告登记',router:'/list_qf',query:{ ywxh:15791},img:img5},
        {text:'存量房转移、抵押组合登记',router:'/list_clf',query:{ ywxh:17869},img:img6},
        {text:'存量房买卖转移登记',router:'/list_clf',query:{ ywxh:15991},img:img6},
        {text:'新建商品房转移登记',router:'/list_xf',query:{ ywxh:15951,jfjfz:1,type:'agent'},img:img2},
        {text:'预告商品房期转现(所有权、抵押权)',router:'/list_xf',query:{ ywxh:17709,jfjfz:1,type:'agent'},img:img2},
        {text:'房屋抵押权首次登记',router:'/list_clf',query:{ ywxh:16071},img:img6},
        {text:'预抵押注销登记',router:'/list_qf',query:{ ywxh:15856},img:img6},
        {text:'抵押权注销登记',router:'/list_clf',query:{ ywxh:16076},img:img6},
      ],

      isshowTabdw:false,

      lcArr:['申请','受理','交款','审批'],
      

      isFirstImg:true,

      
      
    };
  },
  created(){
     
        if(!localStorage.getItem('isLogin')){
          this.$confirm('请先填写登录信息', [{ text: '确定' }]);
          this.$router.push('/govlogin')
        }
  },
  async mounted(){
     this.init()
    
     this.showButtonUserFn()
     let res = JSON.parse(localStorage.getItem("_userinfo"));
     this.userdwlb = res.dqdwlb

     this.initUserDw()

     
  },
  methods:{
    inuser(){
      this.$router.push('/govlogintuser')
        },
    openWeb(index){
      this.$router.push({
        path:'/govlogintext/text',
        query:{
          type:index
        }})
    },

    initUserDw(){
       this.$http.get("/v1/user/getSsdwlbByGrxh").then((res) => {
       this.DwItems = res;
       let hash = {};
       this.DwItems = this.DwItems.reduce((preVal, curVal) => {
          hash[curVal.dwxh]
        ? ""
        : (hash[curVal.dwxh] = true && preVal.push(curVal));
        return preVal;
       }, []);
        this.DwItems = this.DwItems.filter(item=>{
          return item.dwlb =='开发企业'||item.dwlb =='银行' ||item.dwlb =='有房家庭'
        })
      });
    },
    exit(){
      this.$router.push('/govlogin')
        },
    intext(){
            this.$router.push('/govlogintext/text')
        },
    exitLogin(){
        this.$confirm("确定要退出登录", [
        {
          text: "取消",
          onPress: () => {},
        },
        {
          text: "确定",
          onPress: () => {
    
            //清除后台token
            this.$http.get("/sys/login/logout").then((res) => {
              let deviceNo = localStorage.getItem("deviceNo");
              let deviceType = localStorage.getItem("deviceType");
              this.$bit.storage.clear();
              this.$bit.session.clear();
              localStorage.setItem("deviceNo", deviceNo);
               localStorage.setItem("deviceType", deviceType);
              this.$router.push('/govlogin')
              this.userInfo =null
            });
          },
        },
      ]);
      },
      //显示对应的图标
      showButtonUserFn(){
         let res = JSON.parse(localStorage.getItem("_userinfo"));
          this.imgdata = [
                {img:img3,text:'预约'},
           ]
         let pushData= []
        if(res.dqdwlb=='开发企业'){
           this.Maxright= 540
            pushData = ['不动产登记资料查询','预告预抵押合并登记','预购商品房预告登记','预告商品房期转现(所有权、抵押权)','新建商品房转移登记']
           
        }
        if(res.dqdwlb=='有房家庭'){
          this.Maxright= 540
            pushData = ['不动产登记资料查询','存量房转移、抵押组合登记','存量房买卖转移登记','预告商品房期转现(所有权、抵押权)','新建商品房转移登记','房屋抵押权首次登记']
        }
        if(res.dqdwlb=='银行'){
           this.Maxright= 0
           pushData = ['不动产登记资料查询','抵押权注销登记','预抵押注销登记']
          
       
        }
        // if(res.dqdwlb=='经纪企业'){
        //    pushData = ['存量房转移、抵押组合登记','存量房买卖转移登记','预告商品房期转现(所有权、抵押权)','新建商品房转移登记','预告预抵押合并登记','预购商品房预告登记',]
        //      this.imgdata.push( {text:'房屋抵押权首次登记',router:'/list_clf',query:{ ywxh:16071},img:img6})
        // }
        pushData.forEach(item=>{
            this.routerArr.forEach((itemt,index)=>{
              if(item==itemt.text){
                 this.imgdata.push(this.routerArr[index])
              }
            })
          })
      },
      showTabdw(){
        
        this.isshowTabdw = !this.isshowTabdw
      },

      //切换左侧tab方法
      checkTab(index){
      if(index==1){
          this.isActive = '我的申请'
      }else if(index==2){
        if(this.isshowDIANZI){
          
           this.isshowDIANZI =false
        }
        this.isActive = '我的电子证照'
        if(this.isFirstImg){
          this.getImgBase()
          this.isFirstImg =false
        }
      }else{
        this.$confirm('该功能正在开发当中', [{ text: '确定' }]);
        // this.isActive = '我的预约'
      }
       
    },

    //页码点击切换
    changePageno(index){
      if(index==1){
        if(this.pageData.currPageNo>1){
          this.pageData.currPageNo  = this.pageData.currPageNo -1
           this.getListDataFn()
        }
      }else{
        if(this.pageData.currPageNo<this.pageData.pageTotal){
          this.pageData.currPageNo = this.pageData.currPageNo + 1
           this.getListDataFn()
        }
      }
    },
    //页码输入切换
    toPageNo(){
      if(this.pageNo <=this.pageData.pageTotal){
        this.pageData.currPageNo = this.pageNo
        this.getListDataFn()
      }else{
        this.pageData.currPageNo =this.pageData.pageTotal
        this.getListDataFn()
      }
    },
    //上方按钮事件
    entenin(item){
       if(item.text=='预约'){
        this.$confirm('该功能正在开发当中', [{ text: '确定' }]);
      }
      else{
        this.$router.push({
          path:item.router,
          query:item.query
        })
      }
    },
    moveLeft(){
        if(this.positionNumber<0){
        this.$refs.listScrollRef.style.left = this.positionNumber + 180+"px";
        this.positionNumber = this.positionNumber +180
        }
    },
    moveRight(){
      if(this.positionNumber>-this.Maxright){
         this.$refs.listScrollRef.style.left = this.positionNumber - 180+"px";
        this.positionNumber = this.positionNumber -180
      }
       
    },

    //国图电子证照查询
   async getImgBase(){
       this.$loading.show()
       this.cardImgArr = []
      let obj = {
        grqch:this.grInfo.grqch,
        grzjhm:this.grInfo.zjhm,
      }
       await http_noLoadingAndErrorMsg.post('/adiAllPost/bdc-dzzz-zzxx',obj).then(res=>{
            this.cardImgArr = res.data
       }).catch(err=>{
        if(err.indexOf('未查询到相关的zs信息')>0){
           this.$confirm('该用户无宗地图，不动产权证，房屋分层分户图，个人房产证，宗地图等相关电子证照信息', [{
						text: '知道了'
					}])
         }
        
       })
      this.getimg()
    },
    saveData(data, filename) {
          var raw = window.atob(data);
          let rawLength = raw.length;
        //转换成pdf.js能直接解析的Uint8Array类型
          let uInt8Array = new Uint8Array(rawLength);
          for (let i = 0; i < rawLength; ++i) {
            uInt8Array[i] = raw.charCodeAt(i);
          }
          let blob = new Blob([uInt8Array], {type: 'application/pdf'})
          let objectUrl = URL.createObjectURL(blob);
          let aLink =  document.createElement('a');//新添加的  尝试
        
        aLink.download = filename;//新添加的  尝试
        aLink.href=objectUrl;
        aLink.click() 
        console.log('aa2')
        document.body.removeChild(aLink)
        },
     
    //系统内部电子证照
     async getimg(){
      let numberIndex = 0
      this.cardList.forEach((item,index)=>{
       
        setTimeout(()=>{
          this.$http
          .post("/adiAllPost/dsj-dzzz-zzxz", {
            CertificateHolderCode: this.grInfo.dwinfo.zjhm,
            CertificateNumber: '', //证照编号
            CertificateType: item,
          }).then(res=>{
            if(res.dataList){
                let obj = {
                imgSrc:res.dataList[0].imgBase64,
                name:res.dataList[0].certificateType,
                certificateType:res.dataList[0].certificateType,
                bdcdjdydm:res.dataList[0].certificateNumber,
                fileFormat:'img'
                }
                this.cardImgArr.push(obj)
            } 
            numberIndex = numberIndex +1
            if(numberIndex==6){
               this.$loading.hide()
            }else{
               this.$loading.show()
            }
          }).catch(err=>{
            numberIndex = numberIndex +1
            if(numberIndex==6){
               this.$loading.hide()
            }else{
                 this.$loading.show()
            }
          })
        },index*100)
        
      })
      
    },
    
    //将base64转换成可以查看的pdf流
    base64ToArrayBuffer(base64) {
       let binary_string = window.atob(base64);
       let rawLength = binary_string.length;
       let array = new Uint8Array(new ArrayBuffer(rawLength))
        for (var i = 0; i < rawLength; i++) {
        array[i] = binary_string.charCodeAt(i)& 0xff;
        }
        return array;
    },
    //查看电子证照方法
    showCardImg(item){
      this.showImg =true
     
    
      if(item.fileFormat=='pdf'){
        //if(item.certificateType=='不动产权证'){
             this.showImgBox = false
              let blob = this.base64ToArrayBuffer(item.base64)
              let that = this
              setTimeout(() => {
              this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
                          data:blob
                      });
              //这里判断电子证照是否显示，若不显示  则用图片的方式显示
              setTimeout(()=>{
                     if(that.$refs.pdfbox.firstChild.scrollHeight<50){
                       this.showImgBox = true
                       this.shouwImgSrc = item.base64
                     }
              },100)
              
              }, 0);
        //}
        // else{
        //    this.showImgBox = true
        // this.shouwImgSrc = item.base64
        // }
      
      }else{
        this.showImgBox = true
        this.shouwImgSrc = item.imgSrc
      }
    },

    //交款即发证方法
    jfjbzFn(ywxh){
			if(this.$bit.isStaffFn()==='是'){
				this.$bit.router.push(`/list_staff?ywxh=${ywxh}&jfjfz=1`);
			}else{
				this.$bit.router.push(`/list_xf?ywxh=${ywxh}&jfjfz=1&type=agent`);
			}
		},

    //办件列表查询数据
    async init(){
      if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
				this.searchData.grqch = this.grInfo.grqch;
				this.searchData.zjhm = this.grInfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			}else{
				this.searchData.grqch = this.grInfo.dwinfo.dwqch;
				this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			}
      await this.$loading.show();
      this.getListDataFn()
    },
    async getListDataFn(){
      let getData = {
				pageSize: this.pageData.pageSize,
				currPageNo: this.pageData.currPageNo,
				//type: this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1 ? '' : 'company',
				//query: {...this.searchData}
			}
      await this.$http.post('/bms/search/pageSearch',getData).then(async res=>{
				this.listData = res.rows;
        this.pageData.total = res.total
        this.pageData.pageTotal =res.pageTotal
        this.pageNo = this.pageData.currPageNo
				this.listLoad = false;
        await this.$loading.hide();
			}).catch(async err=>{
				await this.$loading.hide();
			})
    },
    isFQR(item) {
			let isFQR = false;
			if (this.lcArr.indexOf(item.hdmc)!=-1 && (item.hddyxh == '15781' || item.hddyxh == '15931')) {
				//预售\现售许可业务单独判断
				let grqch = item.jd_grqch;
				let zjhm = item.jd_zjhm;
				if (this.grInfo.dqdwlb == '开发企业' && grqch && grqch != null && zjhm && zjhm != null) {
					if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm) {
						isFQR = true;
					}
				}
			} else if (item.xgrdwqc&&item.xgrqc&&item.xgrzjhm&&item.xgrdwjs) {
				let grqch = item.xgrqc;
				let zjhm = item.xgrzjhm;
				let qllb = item.hdczqllb;
				let dwlb = item.xgrdwjs;
				let dwqch = item.xgrdwqc;
				if (qllb != '限制权') {
					if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm &&dwlb==this.grInfo.dwinfo.dwlb&&dwqch==this.grInfo.dwinfo.dwqch) {
						isFQR = true;
					}
				} else {
					if (this.grInfo.dwinfo && (this.grInfo.dwinfo.dwlb.indexOf('法院')!=-1|| this.grInfo.dwinfo.dwlb.indexOf('住建')!=-1|| this.grInfo.dwinfo.dwlb.indexOf('资规')!=-1)) {
						isFQR = true;
					}
				}
			} else {
				isFQR = false;
			}
			return isFQR;
		},

    //撤回方法
    async revokeFn(item) {
		if (item.llywmc.indexOf('现房') != -1) {
				this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh, type: 'revoke' });
			} else if (item.llywmc.indexOf('期房') != -1) {
				this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh, type: 'revoke' });
			} else if (item.llywmc.indexOf('存量房') != -1) {
				this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh, type: 'revoke' });
			}
		},
    //取消
		async cancelFn(item) {
			await this.$confirm(`业务编号:${item.ywbh},确认取消此业务?`, [
				{ text: '暂不取消' },
				{
					text: '确认取消',
					onPress: async () => {
						await this.$loading.show();
						await this.$api.ywCancel({ ywbh: item.ywbh, ywmcxh: item.ywmcxh }).then(async res => {
							await this.getListDataFn();
							await this.$loading.hide();
						});
					}
				}
			]);
		},
    //进度
    async goProcessFn(item) {
      console.log(item)
			await this.$loading.show();
			if (item.xtmc == '一体化') {
				this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
			} else {
				this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
			}
		},

    //详情
		async goDetailFn(item) {
			await this.$loading.show();
			if(item.llywmc.indexOf('测绘成果备案新建') != -1&&item.hdmc=='申请'){
			  this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh,ywxh: item.hddyxh });
			}else{
				if(item.llywmc.indexOf('资金监管协议')!=-1){
					this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('资金监管收款')!=-1){
					this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('资金监管付款')!=-1){
					this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if (item.llywmc.indexOf('预售许可') != -1) {
					this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
				}else if (item.llywmc.indexOf('建设进度查勘') != -1) {
					this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.hddyxh });
				} else if (item.llywmc.indexOf('幢价格会商') != -1) {
					this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.hddyxh });
				} else if (item.llywmc.indexOf('现售许可') != -1) {
					this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
				} else {
					if (this.$bit.isStaffFn({},item)==='是') {
						this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else if (item.xgrdwjs&&item.xgrdwjs.indexOf('经纪企业') != -1 && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
						this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else if (item.llywmc.indexOf('现房') != -1) {
						this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else if (item.llywmc.indexOf('期房') != -1) {
						this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else if (item.llywmc.indexOf('存量房') != -1) {
						this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else {
						this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.hddyxh });
					}
				}
			}
		},

    //角色切换
    async loginFn(logData, dwlb) {
     
      await this.$loading.show();
      await this.$http
        .get(`/sys/login/changeRoleType?grxh=${logData}`, { bitload: false })
        .then(async (res1) => {
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$bit.storage.setItem("isLogin", true);
          await this.$bit.storage.setItem("isToken", res1);
          await this.$store.commit("isLogin", true);
          await this.$store.commit("isToken", res1);
          let timer = setTimeout(async () => {
            clearTimeout(timer);
            await this.$api.getGrInfo().then(async (res) => {
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              //存到vuex
              await this.$store.commit("userInfo/set", res);
              await this.$loading.hide();
              await this.$message.success("账号切换成功!");
              await this.$router.replace("/govlogintuser");
              this.pageData.currPageNo = 1
               let resa = JSON.parse(localStorage.getItem("_userinfo"));
               this.userdwlb = resa.dqdwlb
               this.initUserDw()
               this.showButtonUserFn()
               this.init()
               this.isshowTabdw = false
               this.$refs.listScrollRef.style.left = 0
            });
          }, 1000);
        })
        .catch(async (err) => {
          await this.$loading.hide();
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$confirm("角色切换失败,请重新登录.014MDX", [
            {
              text: "知道了",
              onPress: async () => {
                if (window.baseConfig.versionType.indexOf("体验区") !== -1) {
                  await this.$router.replace("/govlogin");
                }
              },
            },
          ]);
        });
    },
    
  },
};
</script>

<style lang="scss" scoped>
@import './pdfh5.css';
.contenta {
  
  width: 100%;
  padding-bottom:20px;
  background: #eaf4fe;
  .content-body{
    width: 1200px;
    margin-left: auto;
    margin-right: auto;
    background: #eaf4fe;
  }
  .one {
    height: 56px;
    line-height: 56px;
    box-sizing: border-box;
    border-bottom: 1px solid #ccc;
    color: #1d87d1;
    font-size: 20px;
    padding: 0 20px;
    
    text-overflow: ellipsis;
    white-space: nowrap;
    background: #fff;
    position:relative;
    
    .welcome-word {
      margin-right: 20px;
      display: inline-block;
      font-size: 22px;
      font-weight: 700;
      max-width: 560px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      vertical-align: bottom;
    }
    span {
      margin-right: 20px;
    }
  }
  .carouselView-box{
    width: 100%;
    height: 140px;
  }
  .carouselView-left{
    width: 70px;
    float: left;
    height: 140px;
    background: #fff;
    display: flex;
    padding-top: 30px;
    box-sizing: border-box;
    padding-left: 20px;
  }
  .carouselView {
    background: #fff;
     float: left;
    box-sizing: border-box;
    height: 140px;
    width: 1060px;
    overflow: hidden;
    position: relative;
    
    box-sizing: border-box;
    .carouselView-content{
       height: 140px;
       width:2680px;
       position: absolute;
       top: 0px;
       left: 0px;
       transition: left 0.5s;
    }
    .item {
      float: left;
      height: 140px;
      width: 180px;
      display: flex;
      align-items: center;
      padding-top: 10px;
      box-sizing: border-box;
      flex-direction: column;
      cursor: pointer;
      .img {
        width: 60px;
        height: 60px;
        margin-bottom: 10px;
      }
      .text {
        font-size: 16px;
        line-height: 20px;
        width: 100%;
        padding-left: 40px;
        padding-right: 40px;
        box-sizing: border-box;
        text-align: center;
      }
      .texttwo{
        padding-left:50px;
        padding-right:50px;
      }
    }
  }
  .table-content {
    height: 610px;
    width: 1200px;
    margin-left: auto;
    margin-right: auto;
    margin-top: 10px;
    .left {
      float: left;
      width: 240px;
      height: 610px;
      background: #eaedf1;
      .item {
        width: 240px;
        font-size: 16px;
        height: 75px;
        position: relative;
        box-sizing: border-box;
        padding-left: 40px;
        padding-right: 15px;
        line-height: 75px;
        text-align: center;
         cursor: pointer;
        img {
          position: absolute;
          left: 35px;
          top: 23px;
        }
      }
      .isInfoActive {
        background: #1d87d1;
        color: #fff;
      }
    }
    .right {
      width: 950px;
      margin-left: 10px;
      height: 610px;
      float: left;
      background: #fff;
      padding: 10px;
      box-sizing: border-box;
      .right-first {
        width: 100%;
        height: 100%;
       
      }
      .right-second{
        width: 100%;
        height: 100%;
        .noImgArr{
          width: 100%;
          height: 100%;
          text-align: center;
          font-size: 20px;
          line-height: 60px;
        }
        .img-box{
          height: 200px;
           width: 300px;
          margin-right: 10px;
          float: left;
          margin-bottom: 10px;
          box-shadow:0 3px 1px -2px rgb(0 0 0 / 20%), 0 2px 2px 0 rgb(0 0 0 / 14%), 0 1px 5px 0 rgb(0 0 0 / 12%);
          img{
            width: 300px;
            height: 150px;
          }
          div{
            height: 40px;
            width: 100%;
            line-height: 40px;
            text-align: center;
            font-size: 14px;
          }
        }
      }
      .right-third {
        width: 100%;
        height: 100%;
       
      }
     
    }
  }
}

//分页器样式
 .page{
          width: 100%;
          height: 30px;
          
          margin-top: 10px;
          display: flex;
          justify-content: center;
          .pagebutton{
            height: 28px;
            width: 68px;
            border: 1px solid #e2e2e2 ;
            float: left;
            line-height: 28px;
            font-size: 12px;
            text-align: center;
            cursor: pointer;
          }
          .margin-r{
           margin-right: -1px;
          }
          .margin-l{
             margin-left: -1px;
          }
          .pageNumber{
            float: left;
            height: 30px;
            width: 40px;
            border: 1px solid #e2e2e2 ;
            line-height: 28px;
            font-size: 12px;
            text-align: center;
            background: #1d87d1;
            color: #fff;
             margin-top: -1px;
            border-radius: 2px;
          }
          .total{
            height: 30px;
            float: left;
            margin-left: 10px;
              font-size: 12px;
              line-height: 30px;
              span{
                margin: 0 5px;
              }
          }
          .page-input{
            padding-left: 10px;
            height: 30px;
            line-height: 30px;
            text-align: left;
            font-size: 12px;
            float: left;
            input{
              height: 28px;
              width: 30px;
              padding: 0 3px;
              margin: 0 10px;
              border: 1px solid #e2e2e2 ;
              outline: none;
              
              text-align: center;
              font-size: 12px;
            }
            div{
              width: 46px;
              font-size: 12px;
              border: 1px solid #e2e2e2 ;
               height: 28px;
               line-height: 28px;
               float: right;
               text-align: center;
               margin-left: 10px;
               cursor: pointer;
            }
          }
        }

//头部组件样式
 .headerd{
         height: 60px;
         width: 100%;
         background: #1d87d1;
         padding-bottom: 20px;
         .box{
             width: 1200px;
             height: 60px;
             display: flex;
             margin-left: auto;
             margin-right: auto;
             align-items: center;
              
              .icon{
              width:40px;
              height: 40px;
              float: left;
              background: url('../../../assets/govloginlogo.png');
              background-repeat:no-repeat;
                  background-size:40px 40px;
              }
              .title{
                  width: 700px;
                  height: 40px;
                  float: left;
                  padding-left: 10px;
                  color: #fff;
                  
                  .onee{
                      height: 16px;
                      width: 100%;
                      font-size: 14px;
                      line-height: 14px;
                  .text1{
                      float: left;
                      height: 100%;
                      line-height: 16px;
                      
                  }
                  .text2{
                      float: left;
                      height: 100%;
                     line-height: 16px;
                    
                  }
                  .circle{
                      width: 10px;
                      height: 100%;
                      float: left;
                      display: flex;
                      justify-content: center;
                      align-items: center;
                      margin-right: 2px;
                       margin-left: 2px;
                      .circle-item{
                          width: 6px;
                          height: 6px;
                          background:#fff;
                          border-radius: 50%;
                      }
            
                      
                  }
                  }
                  .two{
                      height: 40px;
                      font-size: 24px;
                      line-height: 40px;
                      cursor: pointer;
                       font-weight: 30px;
                      
                  }
              }
              .back-button{
                  height: 26px;
                  box-sizing: border-box;
                  cursor: pointer;
                  width: 127px;
                  line-height: 24px;
                  float: left;
                 
                  border: 1px solid #d6e5f4;
                  border-radius: 5px;
                  text-align: center;
                  font-size: 14px;
                     color: #d6e5f4;
                  position: relative;
                  padding-left: 22px;
                  margin-right: 10px;
                  .img{
                      width: 17px;
                      height: 13px;
                      position: absolute;
                      transform: translate(0,-50%);
                      top: 50%;
                      left: 5px;
                      background: url('../../../assets/huitui.png');
                  }
              }
              .right{
                  width: 104px;
                  height: 60px;
                  float: right;
                  line-height: 60px;
                  padding:0 20px;
                  color: #fff;
                  font-size: 14px;
                  cursor: pointer;
                  
              }
              .right:hover{
                background: #1675b8;
              }
         }
     }

//苏小登修改组件样式
.v-application .elevation-1{
  box-shadow: none  !important;
}
.v-data-table-header{
  height: 40px;
}
.v-data-table{
  border-radius: 0px;
  border: 1px solid #e6e6e6;
   th{
      height: 40px !important;
   }
}
.v-data-table thead tr th{
        height: 40px !important;
}

  ::v-deep th{
          height: 40px !important;
          background: #f2f2f2;
          border-right: 1px solid #e6e6e6;
          text-align: center !important;
          box-sizing: border-box;
}
::v-deep td{
          height: 40px !important;
          background: #fff;
          border-right: 1px solid #e6e6e6;
          text-align: center !important;
          box-sizing: border-box;
}
::v-deep .text-start{
  text-align: center !important;
}
.dialog-title{
  height: 50px;
  font-size: 20px;
  line-height: 50px;
  text-align: center;
}
.dialog-img{
  width: 800px;
  height: 450px;
  overflow-y:auto;
  
  border: 2px solid #e2e2e2;
  margin-left:auto;
  margin-right: auto;

img{
    width: 800px;
  }
}
.dialog-button{
  height: 70px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 500;
  button{
  padding: 0 20px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  background: #1d87d1;
  border-radius: 2px;
  color: #fff;
  font-size: 14px;
  }
}
::v-deep .v-dialog{
  overflow: hidden !important;
}
.button-s{
  padding: 0 10px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  background: #1d87d1;
  border-radius: 2px;
  color: #fff;
  font-size: 14px;
  position: relative;
  cursor: pointer;
  .list-box{
      
      
      box-sizing: border-box;
      transition: height 2s;
      position:absolute;
      flex-direction: column;
      top:30px;
      right:0px;
      z-index:20;
      border: 1px solid #d2d2d2;
      background: #fff;
      display: none;
      .list-box-item{
        line-height:30px;
        font-size:14px;
        text-align:left;
        color:#000;
        padding-left:10px;
        padding-right: 10px;
      }
      .list-box-item:hover{
        background: #1d87d1;
        color:#fff;
      }
      
    }
    
}
.button-s:hover{
      .list-box{
        display: flex;
      }
    }
.button-cancel{
  background: #f54743;
}
::v-deep .v-btn--fab.v-btn--contained{
  box-shadow: none;
}
</style>