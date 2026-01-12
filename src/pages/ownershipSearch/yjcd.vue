<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
        <bit-input class="search-input bdcdyh" required label="姓名" placeholder="请输入查询人姓名" :rules="formRules.NOEmpty" v-model="sqrxm"></bit-input>
        <bit-input class="search-input bdcdyh" required label="身份证号" placeholder="请输入查询人身份证号" :rules="formRules.NOEmpty" v-model="sqrzjhm"></bit-input>
        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('宝鸡')>=0 && this.dqgrInfo && this.dqgrInfo.dqdwlb.indexOf('法院')>=0 ">
          <bit-select  :noDefault='true' required label="查询范围" :items="rangeArr" :rules="formRules.NOEmpty" item-text="dickey" item-value="dicvalue" v-model="cxfw"></bit-select>
        </v-col>
		<!-- <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="gofresh">
          重置
        </v-btn> -->
		<btn ref="btn" :btnType="btnType"></btn>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
import btn from '@/components/modules/btn';
import { formRules } from '@/common/validate-rules.js';
export default {
  name: 'list',
  components: {
    btn
  },
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
	  dqgrInfo: JSON.parse(localStorage.getItem("_userinfo")),
      versionType: window.baseConfig.versionType,
	  btnType: {},
	  formRules,
	  jd_gr: [],
	  ywbh: '',
	  hdxh: '',
      sqrxm: '',
      sqrzjhm: '',
      shrmc: '',
      cxsj: '',
	  isappear:false,
	  rangeArr: [],
	  cxfw: ''
    };
  },
  async mounted() {
	  console.log('当前登录信息',this.dqgrInfo)
	  if(this.dqgrInfo && this.dqgrInfo.dwinfo && this.dqgrInfo.dqdwlb.indexOf('资规')>=0){
		  if(this.dqgrInfo.dwinfo.dwqch.indexOf('岐山')!=-1){
			  this.cxfw='610323';
		  }else if(this.dqgrInfo.dwinfo.dwqch.indexOf('扶风')!=-1){
			  this.cxfw='610324';
		  }else if(this.dqgrInfo.dwinfo.dwqch.indexOf('眉县')!=-1){
			  this.cxfw='610326';
		  }else if(this.dqgrInfo.dwinfo.dwqch.indexOf('陇县')!=-1){
			  this.cxfw='610327';
		  }else if(this.dqgrInfo.dwinfo.dwqch.indexOf('千阳')!=-1){
			  this.cxfw='610328';
		  }else if(this.dqgrInfo.dwinfo.dwqch.indexOf('麟游')!=-1){
			  this.cxfw='610329';
		  }else if(this.dqgrInfo.dwinfo.dwqch.indexOf('凤县')!=-1){
			  this.cxfw='610330';
		  }else if(this.dqgrInfo.dwinfo.dwqch.indexOf('太白')!=-1){
			  this.cxfw='610331';
		  }else{
			  this.cxfw='000001';
		  }
	  }
	  if (this.versionType.indexOf('宝鸡') != -1) {
	     this.rangeArr = JSON.parse(this.$bit.storage.getItem('allXZQH')).filter(item => item.dickey == '陕西省')[0].shiList.filter(item1 => item1.dickey == '宝鸡市')[0].qxList.filter(item2 => item2.dicvalue != 610302 && item2.dicvalue != 610303 && item2.dicvalue != 610304 && item2.dicvalue != 610305)
	  }
	  this.rangeArr.unshift({
	    dickey: "市本级",
	    dicvalue: '000001'
	  })
	  await this.init();
  },
  methods: {
	//刷新
	gofresh(){		
		this.$confirm("查询结果是否已保存，重置后将不保存结果，是否确认重置？", [{
		  text: "取消",
		  onPress: () => {
		  }
		},
		{
		  text: "确认",
		  onPress: () => {
		    this.sqrxm= '';
		    this.sqrzjhm= '';
		    this.isappear=false;
		    this.ywbh='';
		    this.init();
			this.$message.success('重置成功!');
		  }
		}
		]);
	},
    //初始化
    async init() {
      window.scrollTo(0, 0);
	  this.btnTypeFn()
    },
	async submitApply() {
		if(this.sqrxm=='' || this.sqrzjhm=='' || this.cxfw==''){
			this.$message.warning('请完善被查询人信息!')
			return
		}
		if(new RegExp("^[ ]+$").test(this.sqrxm)){
			this.$message.warning('请填写被查询人姓名!')
			return
		}
		if(new RegExp("^[ ]+$").test(this.sqrzjhm)){
			this.$message.warning('请填写被查询人证件号码!')
			return
		}
		if(new RegExp("^[ ]+$").test(this.cxfw)){
			this.$message.warning('请选择查询范围!')
			return
		}
		this.jd_gr.push({
		  grqch: this.sqrxm,
		  grxh: '',
		  zjlb: '居民身份证',
		  zjhm: this.sqrzjhm,
		  sfyx: '1',
		  grlb: ''
		})
		this.$http.post('fwqsCxzm/apply', {
		  jd_gr: this.jd_gr,
		  businessinfo: {},
		  glywbh: null,
		  hd: {
			sjly: this.cxfw ,
		  },
		  jd_f: null,
		  jd_jbr: null,
		  jd_ql: {},
		  kdxx: [],
		  ldgh: [],
		  optUserID: null,
		  sfcjdyyw: "",
		  ssywbh: null,
		  tdcrj: [],
		  xgr: {},
		  yd_f: {},
		  yd_gr: [],
		  yd_jbr: null,
		  yd_ql: {},
		  ywbh: null,
		  ywxh: null,
		  zjjg: {},
		  zjr: []
		}).then(async res => {
			this.ywbh = res.ywbh
			if(res.ywbh){
				this.$http.post("/export/bjJtfwxxQuerymxfile", { ywbh: this.ywbh, qx: this.cxfw }).then(async res => {
				  this.$message.success('查询成功')
				  this.isappear = true ;
				  this.$loading.hide()
				  this.init();
				  this.printHt()
				  this.$confirm('请及时点击右上角下载按钮对查询结果进行下载，查询结果将不再进行保存!', [{ text: '知道了' }])
				}) 
			}
		})
	},
	async btnTypeFn() {
	  this.btnType = {};
	  if (!this.isappear) {
	    this.btnType = {
	      tip: `请确认以上信息,如实无误!`,
	      btns: [
	        {
	          str: `查询`,
	          color: '#FF9652',
	          fn: async () => {
				await this.submitApply();
	          }
	        },
			{
			  str: `重置`,
			  color: '#FF9652',
			  fn: async () => {
				await this.gofresh();
			  }
			}
	      ]
	    }
	  } else if (this.isappear) {
	    this.btnType = {
	      btns: [
	        {
	          str: `查看房屋证明`,
	          color: '#FF9652',
	          fn: async () => {
	           await this.printHt()
	          }
	        },
			{
			  str: `重置`,
			  color: '#FF9652',
			  fn: async () => {
				await this.gofresh();
			  }
			}
	      ]
	    }
	  }
	},
	//202211.01增加房屋权属证明预览
	async printHt() {
	  let url = '';
	  await this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: `${this.ywbh}` }).then(async res => {
	    let processHtData = res;
	    if (processHtData.length > 0) {
	      for (let i = 0; processHtData.length > i; i++) {
	        for (let j = 0; processHtData[i].wj.length > j; j++) {
	          if (processHtData[i].wj[j].mc == '房屋权属查询证明') {
	            url = processHtData[i].wj[j].lj;
	          }
	        }
	      }
	    }
	  });
	  this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url), wjmc: "房屋权属查询证明", ywbh: this.ywbh, isApFresh: this.isApFresh });
	},
    timeCheck(time) {
      var date = new Date(time).toJSON();
      var newDate = new Date(+new Date(date) + 8 * 3600 * 1000).toISOString().replace(/T/g, ' ').replace(/\.[\d]{3}Z/, '');
      return newDate
    },
  }
};
</script>

<style lang="scss" scoped>
.btn-div {
  margin-bottom: 5px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.l0 {
  letter-spacing: 0 !important;
}

.create-btn-div {
  position: fixed;
  right: 60px;
  bottom: 30px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.create-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1976d2;
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 1;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
  font-size: 15px;
}

@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    .l {
      width: 100%;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      .search-input {
        flex: 2;
        margin-right: 10px;
        &.type {
          flex: 1;
        }
      }
    }
    .r {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      margin-bottom: 10px;
      .search-input {
        flex: 2;
        margin-right: 20px;
      }
    }
  }
}
@media screen and (max-width: 959px) {
  .search-div {
    .r {
      text-align: right;
    }
  }
}
</style>
