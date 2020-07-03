<template>
  <v-container fluid class="pa-4">
    <v-row no-gutters>
      <v-col cols="12">
        <v-form>
          <v-row cols="12" class="pa-6 headerImg">
            <v-col>
              <h3 class="text-center" style="color:#ffffff">安全、高效、便捷，只为给您最优质的服务</h3>
            </v-col>
          </v-row>
          <v-row>
            <!-- 兼容更小的手机 -->
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              v-for="(item, k) in initeTypeArray"
              :key="k"
              md="2"
            >
              <v-img width="40" height="40" :src="imgNames[k]" @click="item.fn"></v-img>
              <span class="icon-text">{{ item.name }}</span>
            </v-col>
            <v-col :cols="cols" align="center" justify="center" md="2">
              <v-img width="40" height="40" :src="imgNames[4]" @click="mylist"></v-img>
              <span class="icon-text">工作列表</span>
            </v-col>
            <v-col :cols="cols" align="center" justify="center" md="2">
              <v-img width="40" height="40" :src="imgNames[5]" @click="openDialog"></v-img>
              <span class="icon-text">更多选择</span>
            </v-col>
          </v-row>
          <YeWu class="mt-5" />
        </v-form>
      </v-col>
    </v-row>
    <v-row justify="center" v-if="expanArray.length>0">
      <v-expansion-panels focusable>
        <v-expansion-panel v-for="(item,i) in 1" :key="i">
          <v-expansion-panel-header>展开更多选项</v-expansion-panel-header>
          <v-expansion-panel-content class="expan">
            <v-row>
              <v-col
                :cols="cols"
                align="center"
                justify="center"
                v-for="(item, k) in expanArray"
                :key="k"
                md="2"
              >
                <v-img width="40" height="40" :src="imgNames[k]" @click="item.fn"></v-img>
                <span class="icon-text">{{ item.name }}</span>
              </v-col>
            </v-row>
          </v-expansion-panel-content>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-row>

    <v-dialog v-model="dialog" fullscreen hide-overlay transition="fab-transition">
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="closeDialog">
            <v-icon large>mdi-chevron-left</v-icon>
          </v-btn>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-list three-line subheader>
          <v-row justify="start" class="wrap">
            <v-col cols="6" md="4" lg="3" v-for="(item,index) in rolesArray" :key="index">
              <v-checkbox
                v-model="item.show"
                class="mx-2"
                :label="item.lb"
                @change="selectData(item.show,index)"
                dense
              ></v-checkbox>
            </v-col>
          </v-row>
          <v-row align="center">
            <v-subheader>我的业务类型</v-subheader>
          </v-row>

          <v-list-item>
            <v-row>
              <template>
                <template v-for="(item, k) in typeArray">
                  <v-chip
                    :key="k"
                    v-if="item.show"
                    style="margin:4px;"
                    color="orange"
                    label
                    outlined
                  >{{ item.name }}</v-chip>
                </template>
              </template>
            </v-row>
          </v-list-item>
        </v-list>
        <v-divider></v-divider>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
import YeWu from "./yewu";
import {
  companyRoles,
  houseBuildRoles,
  moneyRoles,
  resouceRoles
} from "./roles";
import {userRoles} from './roles1'
export default {
  components: {
    YeWu
  },
  data() {
    return {
      tooltip:false,
      //用户ID
      dlzh: "",
      cols: 3,
      //是否展开面板
      expanShow: true,
      //扩展面板数据
      expanArray: [],
      //删除的图标
      deleteArray: [],
      //普通用户角色
      typeArray: userRoles(),
      imgNames: [
        require("../../assets/buysell.svg"),
        require("../../assets/buy.svg"),
        require("../../assets/sell.svg"),
        require("../../assets/buysell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/sell.svg"),
        require("../../assets/buysell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/sell.svg"),
        require("../../assets/buysell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/sell.svg"),
        require("../../assets/buysell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg"),
        require("../../assets/buy1.svg"),
        require("../../assets/sell1.svg")
      ],
      initeTypeArray: [],
      dialog: false,
      // 角色
      rolesArray: [],
      //接受暂存数据
      filterData: []
    };
  },
  async created() {
	  //判断屏幕大小 向下兼容5s等小屏设备
	  if (document.body.clientWidth <= 320) {
	    this.cols = 4;
	  } else {
	    this.cols = 3;
	  }
	// alert(window.location.href)
	// alert(JSON.stringify(this.$route.query))
	//获取皖事通返回的token 并登陆我们的系统
	//单点登录  开始
	// if(this.$route.query&&this.$route.query.token){
	// 	await this.$http.get(`/signIn/tls/signIn/${this.$route.query.token}`).then(async res1=>{
	// 		this.$bit.storage.setItem('isLogin',true);
	// 		this.$bit.storage.setItem('isToken',res1.token);
	// 		await this.$api.getGrInfo().then(async res=>{
	// 			//添加用户角色
	// 			let userRoles = {
	// 			  lb: res.userinfo.grlb,
	// 			  show: true
	// 			};
	// 			this.rolesArray.push(userRoles);
	// 			//存到vuex
	// 			this.$store.commit("userInfo/set", res);
	// 			if (res.dwinfo !== undefined) {
	// 			  //添加单位角色
	// 			  let unitRoles = {
	// 			    lb: res.dwinfo.dwlb,
	// 			    show: true
	// 			  };
	// 			  this.rolesArray.push(unitRoles);
	// 			  //角色 开发企业
	// 			  if (res.dwinfo.dwlb === "开发企业") {
	// 			    this.typeArray = this.typeArray.concat(companyRoles());
	// 			    console.log('789',this.typeArray)
	// 			    this.inite();
	// 			  } else if (res.dwinfo.dwlb === "银行") {
	// 			    this.typeArray = this.typeArray.concat(moneyRoles());
	// 			    this.inite();
	// 			  } else if (res.dwinfo.dwlb === "住建/房管") {
	// 			    this.typeArray = this.typeArray.concat(houseBuildRoles());
	// 			    this.inite();
	// 			  } else if (res.dwinfo.dwlb === "资规局") {
	// 			    this.typeArray = this.typeArray.concat(resouceRoles());
	// 			    this.inite();
	// 			  }
	// 			} else {
	// 			  this.inite();
	// 			}
	// 			await this.$loading.hide();
	// 		}).catch(async err=>{
	// 			await this.$loading.hide();
	// 		})
	// 	}).catch(async err=>{
	// 		await this.$loading.hide();
	// 	})
	// }else{
	// 	await this.$loading.hide();
	// 	this.$message.error('未获取到token');
	// }
	//单点登录  结束
	
	//注册直接模拟登录
	if (this.$route.params.account !== undefined) {
	  await this.$http
	    .post("/sys/login/login", {
	      account: this.$route.params.account,
	      password: this.$route.params.password
	    })
	    .then(res => {
	      localStorage["isLogin"] = true;
	      localStorage["isToken"] = res;
	      let isLogin = Boolean(localStorage["isLogin"]);
	      this.$store.commit("isLogin", isLogin);
	      this.$store.commit("isToken", res);
	    });
	}
	if (localStorage["isToken"] !== undefined) {
	  await this.$http.get("/v1/user/getSession").then(res => {
	    console.log(res);
	    //添加用户角色
	    let userRoles = {
	      lb: res.userinfo.grlb,
	      show: true
	    };
	    this.rolesArray.push(userRoles);
	    //存到vuex
	    this.$store.commit("userInfo/set", res);
	    if (res.dwinfo !== undefined) {
	      //添加单位角色
	      let unitRoles = {
	        lb: res.dwinfo.dwlb,
	        show: true
	      };
	      this.rolesArray.push(unitRoles);
	      //角色 开发企业
	      if (res.dwinfo.dwlb === "开发企业") {
	        this.typeArray = this.typeArray.concat(companyRoles());
	        this.inite();
	      } else if (res.dwinfo.dwlb === "银行") {
	        this.typeArray = this.typeArray.concat(moneyRoles());
	        this.inite();
	      } else if (res.dwinfo.dwlb === "住建/房管") {
	        this.typeArray = this.typeArray.concat(houseBuildRoles());
	        this.inite();
	      } else if (res.dwinfo.dwlb === "资规局") {
	        this.typeArray = this.typeArray.concat(resouceRoles());
	        this.inite();
	      }
	    } else {
	      this.inite();
	    }
	  });
	if(this.$route.query&&this.$route.query.token){
		//每次进入都要重新登录 切勿频繁进入
		await this.$loading.show();
		//清除 缓存
		this.$bit.storage.clear();
		this.$bit.session.clear();
		this.$store.commit('isLogin', false);
		await this.$http.get(`/signIn/tls/signIn/${this.$route.query.token}`).then(async res=>{
			this.$bit.storage.setItem('isLogin',true);
			this.$bit.storage.setItem('isToken',res.token);
			this.$bit.storage.setItem('wstToken',this.$route.query.token);
			this.$store.commit('isLogin', true);
			await this.useInitFn();
		}).catch(async err=>{
			await this.$loading.hide();
		})
	}else {
		//url不存在token时 本地存在wstToken时
		if(this.$bit.storage.getItem('wstToken')&&this.$bit.storage.getItem('isToken')){
			this.$store.commit('isLogin', true);
			await this.useInitFn();
		}else{
			this.$message.error('未获取到token');
		}
>>>>>>> 8078dccc092da87f36204aeffad11b1d24a15ab2
	}
	//单点登录  结束
    //await this.useInitFn();
  },
  async mounted() {
    //弹出绑定单位 勾选菜单或推荐买卖
    if (this.$route.params.firstlogin && +this.$route.params.firstlogin == 1) {
      delete this.$route.params.firstlogin;
      this.$confirm("是否需要注册成为单位管理员?", [
        { text: "暂不需要" },
        {
          text: "好的,去注册",
          onPress: () => {
            this.$router.push("unitregister");
          }
        }
      ]);
    }
  },
  methods: {
	 async useInitFn(){
		  await this.$api.getGrInfo().then(async res=>{
		  	//添加用户角色
		  	let userRoles = {
		  	  lb: res.userinfo.grlb,
		  	  show: true
		  	};
		  	this.rolesArray.push(userRoles);
		  	//存到vuex
		  	this.$store.commit("userInfo/set", res);
		  	if (res.dwinfo !== undefined) {
		  	  //添加单位角色
		  	  let unitRoles = {
		  	    lb: res.dwinfo.dwlb,
		  	    show: true
		  	  };
		  	  this.rolesArray.push(unitRoles);
		  	  //角色 开发企业
		  	  if (res.dwinfo.dwlb === "开发企业") {
		  	    this.typeArray = this.typeArray.concat(companyRoles());
		  	    console.log('789',this.typeArray)
		  	    this.inite();
		  	  } else if (res.dwinfo.dwlb === "银行") {
		  	    this.typeArray = this.typeArray.concat(moneyRoles());
		  	    this.inite();
		  	  } else if (res.dwinfo.dwlb === "住建/房管") {
		  	    this.typeArray = this.typeArray.concat(houseBuildRoles());
		  	    this.inite();
		  	  } else if (res.dwinfo.dwlb === "资规局") {
		  	    this.typeArray = this.typeArray.concat(resouceRoles());
		  	    this.inite();
		  	  }
		  	} else {
		  	  this.inite();
		  	}
		  	await this.$loading.hide();
		  }).catch(async err=>{
		  	await this.$loading.hide();
		  })
	  },
    selectData(show, index) {
      if (!show) {
        switch (index) {
          case 0:
            this.filterData = this.typeArray.slice(0,userRoles().length);
            this.typeArray = this.typeArray.slice(userRoles().length);
            this.inite();
            break;
          case 1:
            this.filterData = this.typeArray.slice(userRoles().length);
            this.typeArray = this.typeArray.slice(0, userRoles().length);
            this.inite();
            break;
        }
      } else {
        switch (index) {
          case 0:
            this.typeArray = this.filterData.concat(this.typeArray);
            this.inite();
            break;
          case 1:
            this.typeArray = this.typeArray.concat(this.filterData);
            this.inite();
            break;
        }
      }
    },
    inite() {
      this.expanArray=[]
      for (let i in this.typeArray) {
        if (document.body.clientWidth > 960) {
          if (i > 15) {
            this.expanArray.push(this.typeArray[i]);
          }
        } else if (document.body.clientWidth>320) {
          if (i > 9) {
            this.expanArray.push(this.typeArray[i]);
          }
        } else {
          if (i > 6) {
            this.expanArray.push(this.typeArray[i]);
          }
        }
      }
      this.initeTypeArray = [];
      let num = 0;
      for (let i = 0; this.typeArray.length > i; i++) {
        if (this.typeArray[i].show == true) {
          this.initeTypeArray.push(this.typeArray[i]);
          num++;
        }
        if (document.body.clientWidth > 960) {
          if (num === 16) {
            break;
          }
        } else if (document.body.clientWidth > 320) {
          if (num === 10) {
            break;
          }
        } else {
          if (num === 7) {
            break;
          }
        }
      }
    },
    closeDialog() {
      this.dialog = false;
    },
    openDialog() {
      this.dialog = true;
    },
    mylist(){
      this.$router.push('list')
    }
  }
};
</script>
<style lang="scss">
.headerImg {
  background-image: url(../../assets/home_header_bg.jpg);
  background-repeat: no-repeat; /*   背景略平铺1_1 */
  background-size: 100% 100%; /*   背景略平铺1_2 */
  -moz-background-size: 100% 100%; /*   背景略平铺1_3 */
}
.icon-text {
  overflow: hidden; /*自动隐藏文字*/
  text-overflow: ellipsis; /*文字隐藏后添加省略号*/
  white-space: nowrap; /*强制不换行*/
  width: 100%;
  display: inline-block;
  font-size: 14px;
}
.expan {
  .v-expansion-panel-content__wrap {
    padding-right: 12px;
    padding-left: 12px;
  }
}
.wrap {
  .col {
    padding: 0;
  }
}
</style>

