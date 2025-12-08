<template>
  <div class="table">
    <div class="ymtable">
      <!-- <div class="flex">
        <bit-select noDefault label="区划" v-model="qx" :items="qxList" item-text="dickey" item-value="dickey" clearable></bit-select>
        <bit-date label="开始时间" v-model="startTime" clearable :today="false"></bit-date>
        <bit-date label="结束时间" v-model="endTime" clearable :today="false"></bit-date>
      </div> -->
     <table border style="width:100%;margin-top: 10px">
        <thead>
          <tr>
			<th>序号</th>
            <th>报表名称</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item,index) in list" :key="index">
			<template v-if="item.show.indexOf(grInfo.dwinfo.dwlb) != -1 && item.show.indexOf(ywxh) != -1">
				<td>{{index+1}}</td>
				<td>{{item.name}}</td>
				<td style="width:150px;">
				  <input type="button" @click="output(item.path)" value="查询" />
				</td>
			</template>
          </tr>
        </tbody>
      </table>
	  <v-dialog  v-model="dialog_xiazai" max-width="290">
	    <v-card>
	      <v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开下载</v-card-title>
	    
	      <v-card-text>
	        <!-- {{allurl}} -->
	        <v-textarea
	          solo
	          name="input-7-4"
	          label="Solo textarea"
	          :value="allurl"
	          id="form_tone"
	        ></v-textarea>
	  	      <!-- <input style="display: none;" type="text" value="form_tone" id="form_tone"> -->
	      </v-card-text>
	  
	      <v-card-actions>
	        <v-spacer></v-spacer>
	  
	        <v-btn
	          color="green darken-1"
	          text
	          @click="copy"
	        >
	          复制
	        </v-btn>
	  
	        <v-btn
	          color="green darken-1"
	          text
	          @click="dialog_xiazai = false"
	        >
	          取消
	        </v-btn>
	      </v-card-actions>
	    </v-card>
	  </v-dialog>
    </div>
  </div>
</template>

<script>
import { province } from '../../apis/ctt-xzqh'
// import bitSelect from '../../components/ui/bit-select/bit-select.vue'

export default {
  // components: { bitSelect },
  data() {
    return {
	  
      list: [
         {
			name: "监管协议下全部楼栋信息",
			path: "1.监管协议下楼栋信息",
			param: "52133",
			show: "住建/房管,行政审批局,开发企业,银行,18150"
        },
		{
			name: "商品房预售许可列表",
			path: "7.商品房预售许可列表",
			param: "1210",
			show: "住建/房管,行政审批局,开发企业"
        },
        {
			name: "商品房合同管理列表",
			path: "8.商品房合同管理列表",
			param: "52131",
			show: "住建/房管,行政审批局,开发企业"
        },
		{
			name: "单位汇总",
			path: "单位汇总",
			param: "",
			show: "住建/房管,行政审批局"
		},
		{
			name: "项目汇总",
			path: "项目汇总",
			param: "",
			show: "住建/房管,行政审批局"
		},
		{
			name: "业务统计",
			path: "业务统计",
			param: "",
			show: "住建/房管,行政审批局,资规局"
		},
		{
			name: "业务明细",
			path: "业务明细",
			param: "",
			show: "住建/房管,行政审批局,资规局"
		},
		{
			name: "业务汇总",
			path: "业务汇总",
			param: "",
			show: "住建/房管,行政审批局,资规局"
		},
		{
			name: "住建部报表",
			path: "住建部报表",
			param: "",
			show: "住建/房管,行政审批局"
		},
		{
			name: "任意查询",
			path: "任意查询",
			param: "",
			show: "住建/房管,行政审批局"
		}
      ],
	  dialog_xiazai:false,
	  allurl:'',
	  systemJudge:"PC",
      // link: "http://yancheng.bit-service.com:8082/ii-ui/export/downloadTableFile?parameter=",
      link: `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=`,
      qxList: [],
	  versionType: window.baseConfig.versionType,
	  //baseURL:window.baseConfig.baseUrl,
      qx: '',
	  ywxh: '',
      startTime: "",
      endTime: "",
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo'))
    }
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`开始时间不能晚于结束时间!`, [{ text: '知道了' }]);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$confirm(`结束时间不能早于开始时间!`, [{ text: '知道了' }]);
          })
        }
      }
    }
  },
  mounted() {
    this.qxList = JSON.parse(localStorage.getItem('allXZQH'))[9].shiList[8].qxList
	this.init();
	if (this.$route.query.ywxh) {
		this.ywxh = this.$route.query.ywxh
	}
  },
  methods: {
	async init(){
		//验证附件是否上传完毕
		let MobileBoolean = await this.validateMobile();
		console.log('是否移动段',MobileBoolean);
		if (!MobileBoolean) {
			console.log('PC端');
			//pc端------------
			this.systemJudge='PC';
		}else {
			console.log('移动端');
			//移动端------
			let u = navigator.userAgent;
			let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
			let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
			if(isAndroid){
				//这个是安卓操作系统
				this.systemJudge='Android';
			}
			if(isIOS){
			  //这个是ios操作系统
			  this.systemJudge='IOS';
			}
			
		}
		
		
	},
    output(param) {
      if (!param) {
        this.$message.error("功能开发中!")
        return
      }
      let a = document.createElement("a")
	  let start;
	  if(window.baseConfig.lb.indexOf('测试')!=-1){
		  if(window.baseConfig.versionType.indexOf('盐城') != -1){
			start='http://yancheng.bit-service.com:8081/pentaho7/api/repos/%3Ahome%3Aadmin%3Atest%3A' 
		  }else{
			start = `${window.baseConfig.baseUrl.replace("ii-ui", "pentaho7/api/repos/%3Ahome%3Aadmin%3Atest%3A")}`  
		  }
	  }else{
		  start = `${window.baseConfig.baseUrl.replace("ii-ui", "pentaho7/api/repos/%3Ahome%3Aadmin%3Aprod%3A")}`
		  /* if(window.baseConfig.versionType.indexOf('盐城') != -1){
		  	 start='http://yancheng.bit-service.com:8081/pentaho7/api/repos/%3Ahome%3Aadmin%3Aprod%3A'
		  }else{
		  	 start = `${window.baseConfig.baseUrl.replace("ii-ui", "pentaho7/api/repos/%3Ahome%3Aadmin%3Aprod%3A")}`  
		  } */
	  }

	  let AITTUSERTOKEN=this.$bit.storage.getItem('isToken');
      let end = '.prpt/viewer?userid=admin&password=bitservice&AITTUSERTOKEN='+AITTUSERTOKEN;
	  let endParam = '.prpt/viewer?';
      let str;
      let pentaho;
      let xzqh = null;
      let userXzqh = this.grInfo.dwinfo.xzqhxh;
	  if(this.grInfo.dwinfo && (this.grInfo.dwinfo.dwlb == '住建/房管' || this.grInfo.dwinfo.dwlb == '行政审批局')){
			if(userXzqh){
		  		if(userXzqh == '320900'){
		  		  	xzqh = null
		  		}else if(userXzqh == '320902'){
		  			xzqh = "亭湖区"
				}else if(userXzqh == '320903'){
					xzqh = "盐都区"
				}else if(userXzqh == '320904'){
					xzqh = "大丰区"
				}else if(userXzqh == '320913'){
					xzqh = "开发区"
				}else if(userXzqh == '320921'){
					xzqh = "响水县"
				}else if(userXzqh == '320922'){
					xzqh = "滨海县"
				}else if(userXzqh == '320923'){
					xzqh = "阜宁县"
				}else if(userXzqh == '320924'){
					xzqh = "射阳县"
				}else if(userXzqh == '320925'){
					xzqh = "建湖县"
				}else if(userXzqh == '320981'){
					xzqh = "东台市"
				}else if(userXzqh == '320982'){
					xzqh = "盐南新区"
				}else{
					xzqh = null
				}
		  }
	  }else if(this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb == '开发企业'){
		  xzqh = null
		  end = "_开发企业" + end + "&kfqy=" + this.grInfo.dwinfo.dwqch
		  endParam = "_开发企业" + endParam + "kfqy=" + this.grInfo.dwinfo.dwqch
	  }else if(this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb == '银行'){
		  xzqh = null
		  end = "_银行" + end + "&jgyh=" + this.grInfo.dwinfo.dwqch
		  endParam = "_银行" + endParam + "jgyh=" + this.grInfo.dwinfo.dwqch
	  }
      
      if (this.startTime) {
        str += `_KSSJ:${this.startTime}`
      } else {
        str += `_KSSJ:1970-01-01`
      }
      if (this.endTime) {
        str += `_JSSJ:${this.endTime}`
      } else {
        str += `_JSSJ:${this.$bit.bitDateFormat(new Date()).slice(0, 10)}`
      }
      if (this.qx) {
        str += `_XZQH:${this.qx}`
      } else {
        str += `_XZQH:`
      }
	  
	  let city;
	  if(window.baseConfig.versionType.indexOf("测试") !== -1){
		  city=this.versionType.split("测试")[0];
	  }else{
		  city=this.versionType;
	  }

		let pentaho_mobile = start + param + end + "&qxmc=" + xzqh + "&sjly=" +city+ "-一体化" + "&sh2mc=" + city +"市" 
		let pentaho_pc = start + param + endParam + "&qxmc=" + xzqh + "&sjly=" +city+ "-一体化" + "&sh2mc=" + city +"市"
		
		if(this.systemJudge=='PC'){
			//pc端------------
			this.openWindowWithPost(pentaho_pc, '_blank','admin','bitservice',AITTUSERTOKEN,xzqh,city+ "-一体化",city);
		}
		if(this.systemJudge=='Android'){
			//这个是安卓操作系统
			window.location.href = pentaho_mobile;
		}
		if(this.systemJudge=='IOS'){
		    //这个是ios操作系统
		    this.allurl=pentaho_mobile;
		    this.dialog_xiazai = true;//使用复制链接的方法
		}
    },
	openWindowWithPost(url,name,userid,password,AITTUSERTOKEN,qxmc,sjly,city){  
	    let newWindow = window.open('', name);
		
	    let formStr = ''
	    //设置样式为隐藏，打开新标签再跳转页面前，如果有可显示的表单选项，用户会看到表单内容数据
	    formStr = '<form style="visibility:hidden;" method="POST" action="' + url + '">' +
			'<input type="hidden" name="userid" value="' + userid + '" />' +
			'<input type="hidden" name="password" value="' + password + '" />' +
			'<input type="hidden" name="AITTUSERTOKEN" value="' + AITTUSERTOKEN + '" />' +
			'<input type="hidden" name="qxmc" value="' + qxmc + '" />' +
			'<input type="hidden" name="sjly" value="' + sjly + '" />' +
			'<input type="hidden" name="city" value="' + city + '" />' +
			'</form>';
	   
	    newWindow.document.body.innerHTML = formStr;
		newWindow.document.forms[0].submit();
	     
	    return newWindow;  
	},
	copy() {
		var copycode = document.getElementById("form_tone");
		copycode.select(); // 选择对象
		document.execCommand("Copy"); // 执行浏览器复制命令
		this.$message.success("链接复制成功!");
	},
	async validateMobile(){
		return new Promise((resolve,reject)=>{
			let  fujianvalidate = false
				var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
						"Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
						"MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
						"Opera Mini", "Opera Mobi",
						"Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
						"SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
						"Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
				var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
				var user_agent = navigator.userAgent.toString();
				for (let i = 0; i < pda_user_agent_list.length; i++) {
					if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
						fujianvalidate = true;
					}
				}
				var appName = navigator.appName.toString();
				for (let i = 0; i < pda_app_name_list.length; i++) {
					if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
						fujianvalidate = true;
					}
				}
			resolve(fujianvalidate)
		})
	}
  }
}
</script>

<style scoped>
.page {
  position: relative;
}
.content {
  background-color: beige;
  left: 40%;
  position: fixed;
  top: 30%;
  width: 500px;
  height: 450px;
  z-index: 25;
}
.content input[type="button"] {
  width: 70px;

  background-color: rgb(50, 120, 180);

  padding: 5px 20px;

  letter-spacing: 5px;

  color: #eee;
}

.content p {
  margin-right: 20px;
}

.content input {
  width: 150px;

  padding: 5px 10px;

  font-size: 14px;

  border-radius: 4px;

  outline: none;

  border: 1px solid #aaa;
}
.add {
  text-align: center;
}

.ymtable {
  text-align: center;
  width: 80%;
}
.table.ymtable table tr td a {
  color: #369;
  text-decoration: none;
}
.table .ymtable {
  padding: 20px;
}

.table .ymtable table {
  width: 80%;

  border: 1px solid #ccc;

  border-collapse: collapse;
}

.table .ymtable table tr td,
.table .ymtable table tr th {
  padding: 10px;

  border: 1px solid #ccc;

  text-align: center;

  font-size: 14px;

  line-height: 14px;
}

.table .ymtable table tr td a {
  color: #369;

  text-decoration: none;
}

.table .ymtable table .firstCol {
  width: 50px;
}
.table {
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 50px auto;
  border-radius: 5px;
}

.table .add {
  border-bottom: 1px solid #ccc;
  padding: 20px;
}

.table .add label {
  margin-right: 20px;
}

.table .add input {
  width: 150px;

  padding: 5px 10px;

  font-size: 14px;

  border-radius: 4px;

  outline: none;

  border: 1px solid #aaa;
}

.table .add input[type="button"] {
  width: 70px;

  background-color: rgb(50, 120, 180);

  padding: 5px 20px;

  letter-spacing: 5px;

  color: #eee;
}

.table .add .xz {
  margin-left: 50px;
}
.table .ymtable input[type="button"] {
  width: 70px;

  background-color: rgb(50, 120, 180);

  padding: 5px 20px;

  letter-spacing: 5px;

  color: #eee;
}
.ymtable.page input[type="button"] {
  width: 80px;

  background-color: rgb(50, 120, 180);

  padding: 5px 20px;

  letter-spacing: 5px;

  color: #eee;
}
.flex {
  display: flex;
  width: 80%;
  justify-content: space-between;
}
</style>