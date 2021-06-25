<template>
  <div class="contenta">
    <div class='headerd'>
            <div class='box'>
                <div class='icon' @click='exit'></div>
                <div class='title' @click='exit'>
                    <!-- <div class='onee'>
                        <div class='text1'>{{titelObj.titelTextOneitem}}</div>
                        <div class='circle'>
                            <div class='circle-item'></div>
                        </div>
                        <div class='text2'>{{titelObj.titelTextOneitemtwo}}</div>
                    </div> -->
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
      <span v-if='false'>当前单位类型：{{userdwlb}}</span>
      <button class='button-s'  v-if='false' >切换当前单位</button>
    </div>
    <div class='carouselView-box'>
       <div class='carouselView-left'>
         <v-btn fab @click="moveLeft" small color="#1d87d1">
                    <v-icon color="#fff">mdi-chevron-left</v-icon>
                  </v-btn>
       </div>
       <div class="carouselView">
         <div class='carouselView-content' ref="listScrollRef">
           <div class="item" v-for='(item,index) in imgdata' :key='item.text' @click='entenin(item)'>
             <div class="img">
               <img :src="item.img" />
             </div>
             <div class="text" :class="{texttwo:index>3}">{{item.text}}</div>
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

             <template v-slot:item.btns="{ item }">
               <template >
								<button class='button-s button-cancel' v-if="item.hdmc == '申请'&&isFQR(item)"  @click="cancelFn(item)">取消</button>
								<button class='button-s' v-if="item.hdmc == '受理'&&isFQR(item)&&(item.sjywmc.indexOf('抵(买卖)') == -1||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw!='是'))"  @click="revokeFn(item)">
                  撤回</button>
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
        </div>

        <div class='right-third' v-if="isActive=='我的预约'">
          
        </div>
      </div>
    </div>
    </div>
    <!-- 复制首页代码用来点击跳转业务组件 -->
    <role :watchText='watchTextClick' ></role>

    <!-- 展示证件照 -->
    <v-dialog v-model="showImg"  max-width="1000px">
      <div style='height:800px;background:#fff'>
        <div class='dialog-title'>电子证照</div>
        <div class='dialog-img'>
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

import role from './role.vue'

export default {
  name: "user",
  components:{
    role
  },
  data() {
    return {
      nameExit,
      isActive: "我的申请",
      imgdata:[{img:img1,text:'不动产登记资料查询'},
                {img:img3,text:'预约'},
                {img:img2,text:'交房即发证(贷款)'},
                 {img:img2,text:'交房即发证(全款)'},
              //   {img:img5,text:'期房买卖(贷款)'},
              //   {img:img5,text:'期房买卖(全款)'},
              //   {img:img2,text:'现房买卖(贷款)'},
              //   {img:img2,text:'现房买卖(全款)'},
              //  {img:img4,text:'存量房买卖(贷款)'},
              //  {img:img4,text:'存量房买卖(全款)'},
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
          { text: '证件号码', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'certificateNumber' },
					{ text: '证件类型', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'certificateType' },
					{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '100px', value: 'btns' }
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
      
      //触发点击事件
      watchTextClick:'aaa',

      titelObj:{
                titelTextOneitem:'线上苏小登',
                titelTextOneitemtwo:'盐城诚E登',
                titelTextTwo:'盐城市不动产登记、交易、纳税一体化平台',
            },

      positionNumber:0,
      cardImgArr:[],
      cardList:['婚姻登记电子证照','营业执照',
      '建设工程规划许可证','中华人民共和国房地产开发企业资质证书','中华人民共和国建筑工程施工许可证',
      '不动产权证书','中华人民共和国居民身份证'],
      cardListt:['婚姻登记电子证照'],

      showImg:false,
      shouwImgSrc:'',
      isshowDIANZI:true,

      userdwlb:'',
      Maxright:0,
      DwItems:[]
      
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
    
    //this.getImgBase()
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
                path:'/govlogintext/text'
                ,query:{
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
              console.log(this.$http)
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
         console.log(res)
        if(res.dqdwlb=='开发企业'){
          this.Maxright= 1080
          this.imgdata.push({img:img5,text:'期房买卖(贷款)'})
           this.imgdata.push({img:img5,text:'期房买卖(全款)'})
           this.imgdata.push({img:img2,text:'现房买卖(贷款)'})
           this.imgdata.push({img:img2,text:'现房买卖(全款)'})
           this.imgdata.push({img:img6,text:'现房抵押'})
           this.imgdata.push({img:img6,text:'期房抵押'})
        }
        if(res.dqdwlb=='有房家庭'){
          this.Maxright= 1080
          this.imgdata.push({img:img4,text:'存量房买卖(全款)'})
          this.imgdata.push({img:img4,text:'存量房买卖(贷款)'})
          this.imgdata.push({img:img2,text:'现房买卖(贷款)'})
           this.imgdata.push({img:img2,text:'现房买卖(全款)'})
           this.imgdata.push({img:img6,text:'现房抵押'})
           this.imgdata.push({img:img6,text:'存量房抵押'})

        }
        if(res.dqdwlb=='银行'){
          this.Maxright= 900
          this.imgdata.push({img:img6,text:'存量房抵押注销'})
          this.imgdata.push({img:img6,text:'现房抵押注销'})
          this.imgdata.push({img:img6,text:'期房抵押注销'})
        }
        // if(res.dqdwlb=='住建/房管'){
        //   this.Maxright= 1780
        //    this.imgdata.push({img:img5,text:'期房买卖(贷款)'})
        //    this.imgdata.push({img:img5,text:'期房买卖(全款)'})
        //    this.imgdata.push({img:img2,text:'现房买卖(贷款)'})
        //    this.imgdata.push({img:img2,text:'现房买卖(全款)'})
        //    this.imgdata.push({img:img4,text:'存量房买卖(全款)'})
        //    this.imgdata.push({img:img4,text:'存量房买卖(贷款)'})
        //    this.imgdata.push({img:img6,text:'期房抵押'})
        //    this.imgdata.push({img:img6,text:'期房抵押注销'})
        //    this.imgdata.push({img:img6,text:'现房抵押'})
        //    this.imgdata.push({img:img6,text:'现房抵押注销'})
        //    this.imgdata.push({img:img6,text:'存量房抵押'})
        //    this.imgdata.push({img:img6,text:'存量房抵押注销'})
        // }
      },

      showButtonFn(arr){
          // {img:img5,text:'期房买卖(贷款)'},
          //       {img:img5,text:'期房买卖(全款)'},
          //       {img:img2,text:'现房买卖(贷款)'},
          //       {img:img2,text:'现房买卖(全款)'},
          //      {img:img4,text:'存量房买卖(贷款)'},
          //      {img:img4,text:'存量房买卖(全款)'},
        arr.forEach(item=>{
          if(item.name=='存量房买卖抵(买卖)'){
            this.imgdata.push({img:img4,text:'存量房买卖(贷款)'})
          }
          if(item.name=='存量房转移（买卖）'){
            this.imgdata.push({img:img4,text:'存量房买卖(全款)'})
          }
          if(item.name=='期房买卖抵(买卖)'){
            this.imgdata.push({img:img5,text:'期房买卖(贷款)'})
          }
          if(item.name=='期房买卖'){
            this.imgdata.push({img:img5,text:'期房买卖(全款)'})
          }
          if(item.name=='现房买卖抵(买卖)'){
            this.imgdata.push({img:img2,text:'现房买卖(贷款)'})
          }
          if(item.name=='现房买卖'){
            this.imgdata.push({img:img2,text:'现房买卖(全款)'})
          }
        })
      },

      checkTab(index){
      if(index==1){
          this.isActive = '我的申请'
      }else if(index==2){
        if(this.isshowDIANZI){
           this.getimg()
           this.isshowDIANZI =false
        }
        this.isActive = '我的电子证照'
       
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
      console.log(item)
      if(item.text=='不动产登记资料查询'){
        this.$router.push({path:'/user/myhouses',query:{
          isSuxiaodeng:true
        }})
      }
      if(item.text=='期房买卖(贷款)'){
        //this.watchTextClick = '期房买卖抵(买卖)'
         this.$router.push({path:'/list_qf',query:{
           ywxh:17554
         }})
      }
       if(item.text=='期房买卖(全款)'){
        this.$router.push({path:'/list_qf',query:{
           ywxh:15791
         }})
      }
      if(item.text=='存量房买卖(贷款)'){
        this.watchTextClick = "存量房买卖抵(买卖)"
      }
      if(item.text=='存量房买卖(全款)'){
        this.watchTextClick = "存量房转移（买卖）"
      }
       if(item.text=='现房买卖(全款)'){
        this.$router.push({path:'/list_xf',query:{
           ywxh:15951
         }})
      }
       if(item.text=='现房买卖(贷款)'){
       // this.watchTextClick = "现房买卖抵(买卖)"
       this.$router.push({path:'/list_xf',query:{
           ywxh:17709
         }})
      }
      if(item.text=='期房抵押注销'){
       // this.watchTextClick = "现房买卖抵(买卖)"
       this.$router.push({path:'/list_qf',query:{
           ywxh:15856 
         }})
      }
      if(item.text=='期房抵押'){
       // this.watchTextClick = "现房买卖抵(买卖)"
       this.$router.push({path:'/list_qf',query:{
           ywxh:15831 
         }})
      }
      if(item.text=='现房抵押注销'){
       // this.watchTextClick = "现房买卖抵(买卖)"
       this.$router.push({path:'/list_xf',query:{
           ywxh:16036  
         }})
      }
      if(item.text=='现房抵押'){
       // this.watchTextClick = "现房买卖抵(买卖)"
       this.$router.push({path:'/list_xf',query:{
           ywxh:16031  
         }})
      }
      if(item.text=='存量房抵押注销'){
       // this.watchTextClick = "现房买卖抵(买卖)"
       this.$router.push({path:'/list_clf',query:{
           ywxh:16076  
         }})
      }
      if(item.text=='存量房抵押'){
       // this.watchTextClick = "现房买卖抵(买卖)"
       this.$router.push({path:'/list_clf',query:{
           ywxh:16071   
         }})
      }
      if(item.text=='预约'){
        this.$confirm('该功能正在开发当中', [{ text: '确定' }]);
      }
      if(item.text=='交房即发证(全款)'){
        this.jfjbzFn('15951')
      }
      if(item.text=='交房即发证(贷款)'){
        this.jfjbzFn('17709')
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

    //getImgBase
    getImgBase(){
      // this.$http.post('/adiAllPost/bdc-dzzz-zzxx?grqch=王测试'+'&grzjhm=220524198908082211').then(res=>{

      // })
        this.$http.post('/adiAllPost/bdc-dzzz-zzxx',{grqch:'王测试',grzjhm:220524198908082211}).then(res=>{

      })
    },
    //获取电子证照方法
    getimg(){
      this.cardList.forEach((item,index)=>{
         this.$loading.show();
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
                certificateNumber:res.dataList[0].certificateNumber
                }
                this.cardImgArr.push(obj)
              
                this.$loading.hide();
            }
               
          })
        },index*100)
        
      })
      
    },
    
    //查看电子证照方法
    showCardImg(item){
      this.showImg =true
      this.shouwImgSrc = item.imgSrc
    },

    //交款即发证方法
    jfjbzFn(ywxh){
			if(this.$bit.isStaffFn()==='是'){
				this.$bit.router.push(`/list_staff?ywxh=${ywxh}&jfjfz=1`);
			}else{
				this.$bit.router.push(`/list_xf?ywxh=${ywxh}&jfjfz=1&type=agent`);
			}
		},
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
				rows: this.pageData.pageSize,
				page: this.pageData.currPageNo,
				type: this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1 ? '' : 'company',
				query: {...this.searchData}
			}
      console.log('aaa')
      await this.$api.getHandleBussDataList(getData).then(async res=>{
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
			if (item.hdmc == '申请' && (item.ywmcxh == '15781' || item.ywmcxh == '15931')) {
				//预售\现售许可业务单独判断
				let grqch = item.jd_grqch;
				let zjhm = item.jd_zjhm;
				if (this.grInfo.dqdwlb == '开发企业' && grqch && grqch != null && zjhm && zjhm != null) {
					if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm) {
						isFQR = true;
					}
				}
			} else if (item.xgrqllb && item.xgrqllb != '') {
				let lsArr = item.xgrqllb.split(',');
				let grqch = lsArr[0];
				let zjhm = lsArr[1];
				let qllb = lsArr[2];
				let dwlb = lsArr[3];
				let dwqch = lsArr[4];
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
			await this.$confirm(`业务编号:${item.ywbh},确认撤回此业务?`, [
				{ text: '暂不撤回' },
				{
					text: '确认撤回',
					onPress: async () => {
						await this.$loading.show();
						await this.$api.ywRevoke({ ywbh: item.ywbh, ywmcxh: item.ywmcxh }).then(async res => {
							await this.$loading.hide();
							await this.$confirm('撤回成功!', [
								{
									text: '知道了',
									onPress: async () => {
										await this.getListDataFn();
									}
								}
							]);
						});
					}
				}
			]);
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

    async goProcessFn(item) {
			await this.$loading.show();
			if (item.xtmc == '一体化') {
				this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			} else {
				this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			}
		},

    //详情
		async goDetailFn(item) {
			await this.$loading.show();
			if (item.llywmc.indexOf('预售许可') != -1) {
				this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			} else if (item.llywmc.indexOf('现售许可') != -1) {
				this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			}else {
				if(this.grInfo.dwinfo.dwlb=='资规局'||this.grInfo.dwinfo.dwlb=='住建/房管'||this.grInfo.dwinfo.dwlb=='法院'){
					this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.xgrqllb.split(',')[3]=='经纪企业'&&item.sjywmc.indexOf('抵(抵押)')==-1&&item.jfjfz!='是'){
					this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('现房')!=-1){
					this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('期房')!=-1){
					this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('存量房')!=-1){
					this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else{
					this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}	
			}
		},
    
  },
};
</script>

<style lang="scss" scoped>
.contenta {
  
  width: 100%;
  height: 100%;
  background: #eaf4fe;
  .content-body{
    width: 1200px;
    margin-left: auto;
    margin-right: auto;
  }
  .one {
    height: 56px;
    line-height: 56px;
    box-sizing: border-box;
    border-bottom: 1px solid #ccc;
    color: #1d87d1;
    font-size: 20px;
    padding: 0 20px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    background: #fff;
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
  height: 650px;
  overflow-y:auto;
  overflow-x:hidden;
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
}
.button-cancel{
  background: #f54743;
}
::v-deep .v-btn--fab.v-btn--contained{
  box-shadow: none;
}
</style>