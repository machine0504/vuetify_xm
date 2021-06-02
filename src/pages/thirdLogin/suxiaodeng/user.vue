<template>
  <div class="contenta">
    <div class='headerd'>
            <div class='box'>
                <div class='icon' @click='exit'></div>
                <div class='title' @click='exit'>
                    <div class='onee'>
                        <div class='text1'>{{titelObj.titelTextOneitem}}</div>
                        <div class='circle'>
                            <div class='circle-item'></div>
                        </div>
                        <div class='text2'>{{titelObj.titelTextOneitemtwo}}</div>
                    </div>
                    <div class='two'>盐城市不动产一体化交易中心
                    <span></span></div>
                </div>
                <div class='back-button' @click='exit'><div class='img'></div>返回网站首页</div>
                <div class='right' @click='intext'>操作指南</div>
                <div class='right' @click='inuser'>用户中心</div>
                <div class='right' @click='exitLogin'>退出登录</div>
            </div>
        </div>
    <div class='content-body'>
       <div class="one">
      <span class="welcome-word"> 欢迎您！ {{grInfo.grqch}} </span>
      <span>联系电话：{{grInfo.lxdh}}</span>
      <span>证件号码：{{grInfo.zjhm}}</span>
    </div>
    <div class="carouselView">
      <div class="item" v-for='item in imgdata' :key='item.text' @click='entenin(item)'>
        <div class="img">
          <img :src="item.img" />
        </div>
        <div class="text">{{item.text}}</div>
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

        <div class="item" @click='checkTab(3)' :class="{ isInfoActive: isActive == '我的预约' }">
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
              :page="pageData.currPageNo"
              :items-per-page="this.listData.length"
              class="elevation-1"
              hide-default-footer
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

        <div class='right-third' v-if="isActive=='我的预约'">
          
        </div>
      </div>
    </div>
    </div>
   
    <role :watchText='watchTextClick'></role>
  </div>
</template>

<script>
import img1 from '../../../assets/zfxxcx.png'
import img2 from '../../../assets/bdcdj.png'
import img3 from '../../../assets/yuyue02.png'
import img4 from '../../../assets/yitihua.png'
import img5 from '../../../assets/fuwu-3.png'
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
      imgdata:[{img:img1,text:'住房信息查询'},
               {img:img2,text:'不动产抵押登记'},
               {img:img5,text:'预购商品房抵押预告登记'},
               {img:img5,text:'预购商品房预告登记'},
               {img:img4,text:'一体化现有业务'},
               {img:img3,text:'预约'},],
      headers: [
					{ text: '创建时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj' },
					{ text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
					{ text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
					{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl' },
					{ text: '当前步骤', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hdmc' },
					{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '200px', value: 'btns' }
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
  },
  methods:{
    inuser(){
            this.$router.push('/govlogintuser')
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
              this.$bit.storage.clear();
              this.$bit.session.clear();
              localStorage.setItem("deviceNo", deviceNo);
              this.$router.push('/govlogin')
              this.userInfo =null
            });
          },
        },
      ]);
      },
      checkTab(index){
      if(index==1){
          this.isActive = '我的申请'
      }else if(index==2){
        this.isActive = '我的电子证照'
      }else{
        this.isActive = '我的预约'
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
      if(item.text=='住房信息查询'){
        this.$router.push('/user/myhouses')
      }
      if(item.text=='不动产抵押登记'){
        this.watchTextClick = '存量房买卖抵(买卖)'
      }
      if(item.text=='预购商品房抵押预告登记'){
        this.watchTextClick = '期房买卖抵(买卖)'
      }
       if(item.text=='预购商品房预告登记'){
        this.watchTextClick = '期房买卖(买卖)'
      }
      if(item.text=='一体化现有业务'){
        this.$router.push('/index')
      }
      if(item.text=='预约'){
        this.$confirm('该功能正在开发当中', [{ text: '确定' }]);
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
  .carouselView {
    background: #fff;
    padding: 0 60px;
    box-sizing: border-box;
    height: 140px;
    width: 100%;
    .item {
      float: left;
      height: 140px;
      width: 180px;
      display: flex;
      align-items: center;
      padding-top: 10px;
      box-sizing: border-box;
      flex-direction: column;
      .img {
        width: 60px;
        height: 60px;
        margin-bottom: 10px;
      }
      .text {
        font-size: 16px;
        line-height: 20px;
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
         background: #4A9fda;
         padding-bottom: 20px;
         .box{
             width: 1200px;
             height: 60px;
             padding-top: 10px;
             margin-left: auto;
             margin-right: auto;
              padding-bottom: 10px;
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
                      height: 24px;
                      font-size: 20px;
                      line-height: 20px;
                      
                  }
              }
              .back-button{
                  height: 26px;
                  box-sizing: border-box;
                  
                  width: 127px;
                  line-height: 24px;
                  float: left;
                  margin-top: 7px;
                  border: 1px solid #d6e5f4;
                  border-radius: 5px;
                  text-align: center;
                  font-size: 14px;
                     color: #d6e5f4;
                  position: relative;
                  padding-left: 22px;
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
                  height: 40px;
                  float: right;
                  line-height: 40px;
                  padding:0 20px;
                  color: #fff;
                  font-size: 14px;
                  cursor: pointer;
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
</style>