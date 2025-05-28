
<template>
  <!-- <v-touch  class="wrapper" style="touch-action: pan-y !important;" :swipeleft="swiperleft" :swiperight="swiperright"> -->
  <v-container class="wrap">
    <v-card elevation="12" style="margin-bottom: 16px" v-if="nousershow">
      <v-card-title><span class="headline">{{grInfo.dqdwlb == '有房家庭'?'个人信息展示':'单位信息展示'}}</span></v-card-title>
      <div style="margin-left: 16px; color: #f0ad4e; font-size: 16px" v-if="grInfo.dqdwlb == '有房家庭' && !wxno && !dz">信息不全,不完整,请先完善</div>
      <v-card-text>
        <v-container>
          <v-form ref="form" lazy-validation v-model="valid">
            <v-row>
              <v-col cols="12" sm="6" v-if="(memberShow || adminshow)&&(versionType.indexOf('重庆')==-1||grInfo.dqdwlb != '有房家庭')">
                <v-text-field label="单位类别" dense prepend-icon="mdi-podium" v-model="dwlb" disabled></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" v-if="versionType.indexOf('重庆')==-1||grInfo.dqdwlb != '有房家庭'">
                <v-text-field label="单位名称" disabled dense prepend-icon="mdi-domain"  v-desensitize="{ type: 'company', value: dwqch }" :value="dwqch"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" v-if="fjdwqch">
                <v-text-field label="父级单位名称" disabled dense prepend-icon="mdi-domain"  v-desensitize="{ type: 'company', value: fjdwqch }" :value="fjdwqch"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-if="grInfo.dwinfo" :label="grInfo.dwinfo.zjlb" disabled dense prepend-icon="mdi-badge-account-horizontal-outline" v-desensitize="{ type: grInfo.dqdwlb.indexOf('有房家庭')!=-1?'idCard':'company', value: zjhm }" :value="zjhm"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" v-if="grInfo.dqdwlb == '有房家庭'">
                <v-text-field v-if="grInfo.dwinfo" label="联系电话" disabled dense prepend-icon="mdi-tablet-android" v-desensitize="{ type: 'phone', value: grInfo.lxdh }" :value="grInfo.lxdh"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" v-if="grInfo.dqdwlb == '有房家庭'&&versionType.indexOf('重庆')==-1">
                <v-text-field v-if="grInfo.dwinfo" label="微信号" dense prepend-icon="mdi-wechat" color="#9575cd" :rules="Wxnorules" v-desensitize="{ type: 'phone', value: grInfo.lxdh }" :value="wxno" @input="handleWxnoInput"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" v-if="grInfo.dqdwlb == '有房家庭'">
                <v-textarea dense prepend-icon="mdi-google-maps" label="联系地址"  color="#9575cd" v-desensitize="{ type: 'lxdz', value: dz }" :value="dz" @input="handleDzInput" :rules="Lxdzrules" auto-grow rows="1"></v-textarea>
              </v-col>
              <v-col cols="12" sm="6" v-if="(memberShow || adminshow) && sshy">
                <v-text-field label="所属行业" dense prepend-icon="mdi-book-open-outline" v-model="sshy" disabled></v-text-field>
              </v-col>
            </v-row>
          </v-form>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="green darken-1" dark v-if="grInfo.dqdwlb == '有房家庭'" @click="saveGrData">保存</v-btn>
      </v-card-actions>
      <!-- <v-divider light inset></v-divider> -->
      <div style="width: 100%; height: 1px; border-top: solid #acc0d8 1px"></div>
      <!-- 更改法定代表人 是由新法人去发起 按照正常业务逻辑 新法人注册进来就是有房家庭 所以菜单放在那里 -->
      <v-card-actions v-if="versionType.indexOf('北海')!=-1&&grInfo.dqdwlb == '有房家庭'">
        <v-spacer></v-spacer>
        <v-btn color="#6595f4" dark @click="editBhfr">更改法定代表人</v-btn>
      </v-card-actions>
      <v-card-actions v-if="grInfo.dqdwlb == '经纪企业'&&versionType.indexOf('重庆')!=-1&& hdzt === '已审核'">
        <v-spacer></v-spacer>
        <v-btn color="#6595f4" dark @click="()=>{$router.push('/user/headimg')}">个人头像上传</v-btn>
        <v-btn color="#6595f4" dark @click="()=>{$router.push('/user/companylogo')}" v-if="(memberShow || adminshow)">企业logo上传</v-btn>
      </v-card-actions>
      <v-card-actions v-if="isHaveChildUnit&&!fjdwxh&&(memberShow || adminshow)&&versionType.indexOf('汉中')==-1">
        <v-spacer></v-spacer>
        <v-btn color="#6595f4" dark @click="()=>{$router.push('/user/childunit')}">我的子单位</v-btn>
      </v-card-actions>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="#6595f4" v-if="(memberShow||adminshow)&&grInfo.dqdwlb.indexOf('资规')!=-1" dark @click="userManage">用户管理</v-btn>
        <!-- <v-btn color="#6595f4" dark @click="weixinFn" v-if="versionType.indexOf('宝鸡')!=-1">拉起微信</v-btn> -->
        <v-btn color="#6595f4" dark @click="addNewUnit" v-if="versionType.indexOf('邢台')==-1&&versionType.indexOf('北海')==-1&&versionType.indexOf('铜陵')==-1&&versionType.indexOf('汉中')==-1&&versionType.indexOf('济源')==-1&&versionType.indexOf('延安')==-1">新增单位</v-btn>
        <v-btn color="#6595f4" dark @click="visitMember" v-if="(memberShow || adminshow) && hdzt === '已审核' && dqidArr.length === 1&&(versionType.indexOf('重庆')==-1||grInfo.dqdwlb != '有房家庭')">邀请成员</v-btn>
        <v-btn color="#6595f4" dark @click="visitMember" v-if="dqidArr.length > 1 && hdzt === '已审核'">邀请成员</v-btn>
      </v-card-actions>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="#6595f4" dark @click="writeData" v-if="memberShow && dqdwlb === '有房家庭'&&versionType.indexOf('重庆')==-1">录入未成年信息</v-btn>
        <v-btn color="#6595f4" dark @click="mountUnit" v-if="(memberShow || adminshow) && dqdwlb !== '有房家庭'&&versionType.indexOf('汉中')==-1">挂载到上级单位</v-btn>
        <v-btn color="#6595f4" @click="()=>$router.push('/user/jcgzunit')" dark v-if="(memberShow || adminshow) && dqdwlb !== '有房家庭'&&versionType.indexOf('汉中')==-1&&fjdwxh ">解除挂载上级单位</v-btn>
      </v-card-actions>
      <v-card-title v-if="(versionType.indexOf('重庆')==-1||grInfo.dqdwlb != '有房家庭')">
        <span class="headline">{{grInfo.dqdwlb == '有房家庭'?'家庭成员列表':'单位成员列表'}}</span>
        <span v-if="grInfo.dqdwlb == '有房家庭'" style="font-size:14px;color:rgba(0,0,0,0.6);margin-left:5px;">
          <template v-if="versionType.indexOf('铜陵')!=-1">
            (<v-btn class="del-btn px-0" depressed text color="#6595f4" @click="updateSpouse">
              从民政获取
            </v-btn>
            )
          </template>
        </span>
      </v-card-title>
      <div class="selecttype" v-if="(memberShow||adminshow)&&grInfo.dqdwlb != '有房家庭'&&!fjdwxh">
        <v-switch color="#6595f4" label="批量选中授权" value="批量选中授权" hide-details dense class="swtich" @change="selectplsq"></v-switch>
        <v-switch color="#6595f4" label="全部选中授权" value="全部选中授权" hide-details dense class="swtich" @change="selectqbxz"></v-switch>
      </div>
      <div class="grqchsearch" v-if="(memberShow||adminshow)&&grInfo.dqdwlb != '有房家庭'&&pageTotal > 1">
            <v-text-field placeholder="请输入姓名搜索" filled rounded dense v-model="queryGrqch" background-color="#fff" color="#ccc" prepend-inner-icon="mdi-cloud-search-outline" class="search-text"></v-text-field>
            <button class="search-btn" @click="searchPersonByGrqch">搜索</button>
      </div>
      <v-card-text v-if="(versionType.indexOf('重庆')==-1||grInfo.dqdwlb != '有房家庭')">
        <v-expansion-panels popout focusable>
          <v-expansion-panel v-for="(item, i) in memberData" :key="i" @click="sureMember(i, item.grxh, item.roleid, item.grdwj, item.grqch)">
            <v-expansion-panel-header :style="grInfo.grxh === item.grxh ? 'color:#6595f4' : ''">
            {{$store.getters['desensitize/isShowAll']?item.grqch:$desensitize.name(item.grqch)}}<span>({{ item.grdwj }})</span>
            </v-expansion-panel-header>
            <v-expansion-panel-content>
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field dense disabled v-model="item.grdwj" prepend-icon="mdi-podium" label="个人类别"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field dense disabled v-model="item.grxh" prepend-icon="mdi-book-open-outline" label="个人序号"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field dense disabled  prepend-icon="mdi-tablet-android" label="联系电话" :value="$store.getters['desensitize/isShowAll']?item.lxdh:$desensitize.phone(item.lxdh)"></v-text-field>
                </v-col>
              </v-row>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-expansion-panels>
        <v-pagination v-model="currPageNo" :total-visible="7" :length="pageTotal" @input="changePage" class="my-4" v-if="pageTotal > 1"></v-pagination>
      </v-card-text>
      <v-card-actions style="display: flex; flex-wrap: wrap" v-if="dqidArr.length === 1">
        <v-spacer></v-spacer>
        <v-btn color="#6595f4" dark @click="editfr" v-if="versionType.indexOf('北海')==-1&&grInfo.dqdwlb != '有房家庭'">更改法定代表人</v-btn>
        <v-btn color="#6595f4" :disabled="disabled" :dark="!disabled" v-if="memberShow && !adminshow && !usershow&& !fjdwxh && (versionType.indexOf('重庆')==-1||grInfo.dqdwlb != '有房家庭')" @click="authorRity">权限管理</v-btn>
        <v-btn color="red" :disabled="disabled" @click="detach" :dark="!disabled" v-if="memberShow && !adminshow && !usershow && (versionType.indexOf('重庆')==-1||grInfo.dqdwlb != '有房家庭')">移除成员</v-btn>
      </v-card-actions>
      <v-card-actions style="display: flex; flex-wrap: wrap" v-if="dqidArr.length > 1">
        <v-spacer></v-spacer>
        <v-btn color="#6595f4" dark @click="editfr" v-if="versionType.indexOf('北海')==-1&&grInfo.dqdwlb != '有房家庭'">更改法定代表人</v-btn>
        <v-btn color="#6595f4" :disabled="disabled" :dark="!disabled" @click="authorRity" v-if="!fjdwxh">权限管理</v-btn>
        <v-btn color="red" :disabled="disabled" @click="detach" :dark="!disabled">移除成员</v-btn>
      </v-card-actions>
      <v-card-actions style="display: flex; flex-wrap: wrap" v-if="dqidArr.length === 1">
        <v-spacer></v-spacer>
        <v-btn color="#6595f4" :disabled="disabled" :dark="!disabled" v-if="!memberShow && adminshow && !usershow" @click="setadmin">授予单位管理员</v-btn>
        <v-btn color="red" :disabled="disabled" :dark="!disabled" v-if="!memberShow && adminshow && !usershow" @click="retadmin">取消单位管理员</v-btn>
        <v-btn color="#6595f4" dark @click="unbind" v-if="!memberShow && !adminshow && usershow">解除绑定</v-btn>
      </v-card-actions>
      <v-card-actions style="display: flex; flex-wrap: wrap" v-if="dqidArr.length > 1">
        <v-spacer></v-spacer>
        <v-btn color="#6595f4" :disabled="disabled" :dark="!disabled" @click="setadmin">授予单位管理员</v-btn>
        <v-btn color="red" :disabled="disabled" :dark="!disabled" @click="retadmin">取消单位管理员</v-btn>
      </v-card-actions>
    </v-card>
    <v-card elevation="12" v-if="versionType.indexOf('汉中')==-1">
      <v-toolbar color="#6595f4" dark flat>
        <v-icon>mdi-silverware</v-icon>
        <v-toolbar-title>{{versionType.indexOf('重庆')!=-1?'账号切换':'单位切换'}}</v-toolbar-title>
      </v-toolbar>
      <v-list shaped rounded>
        <v-list-item-group color="#6595f4" v-model="item">
          <div class="search" v-if="dqDwListTotal > 1">
            <v-text-field placeholder="请输入关键词搜索" filled rounded dense v-model="queryDwqch" background-color="#fff" color="#ccc" prepend-inner-icon="mdi-cloud-search-outline" class="search-text" @input="selectDwFn"></v-text-field>
            <button class="search-btn" @click="searchDwByDwqch">搜索</button>
          </div>
          <!-- eslint-disable -->
          <v-list-item v-for="(item, i) in items" :key="i">
            <v-list-item-content @click="loginFn(item.grxh, item.dwlb,item)">
              <v-list-item-title v-text="
									item.dwlb === '消费者'
										? '游客'
										: (item.dwlb.indexOf('有房家庭') !== -1
												? '个人'
												: item.dwlb.indexOf('有房单位') !== -1
												? '购房企业和有房企业'
												: item.dwlb.indexOf('住建/房管') !== -1
												? '住建/房管局'
												: item.dwlb.indexOf('权籍调查企业') !== -1
												? '权调企业'
												: item.dwlb) +
										  '-' +
										  (item.dwqch.indexOf('有房家庭') !== -1
												? item.dwqch.replace('有房家庭', '')
												: item.dwqch.indexOf('有房单位') !== -1
												? item.dwqch.replace('有房单位', '')
												: $store.getters['desensitize/isShowAll']?item.dwqch:$desensitize.company(item.dwqch))
								"></v-list-item-title>
            </v-list-item-content>
            <v-chip @click="item.zt === '审核中'&&item.ywmcxh==7648 ? selectYj($event, item.ywbh, item.hdwzh) : loginFn(item.grxh, item.dwlb,item)" v-if="item.dwlb !== '消费者'" small text-color="white" :color="item.zt === '已审核' ? 'green' : item.hdwzh === '首活动' ? 'red' : 'orange'">
              {{ item.hdwzh === '首活动'&&item.ywmcxh==7648 ? '重新编辑并发送' : item.zt === '已审核' ? item.zt : item.ywmcxh==7648?'发送二维码审核':item.hdwzh === '首活动'?'待审核':'待审核' }}
            </v-chip>
          </v-list-item>
          <v-pagination v-model="dqDwcurrPageNo" :length="dqDwListTotal" :total-visible="7" @input="changePageDw" class="my-4" v-if="searchShow&&dqDwListTotal > 1" color="#6595f4"></v-pagination>
        </v-list-item-group>
      </v-list>
    </v-card>
    <v-dialog v-model="dialog" width="90%" persistent max-width="600px">
      <v-card>
        <v-card-text style="padding:0px 12px">
          <v-form ref="form_gz" lazy-validation v-model="valid_gz">
            <v-row>
              <v-col cols="12">
                <v-autocomplete hint="输入完毕后,请点击右侧图标搜索" v-model="gz_zjhm" itemText="dwqch" itemValue="zjhm" :items="states" label="上级单位名称" placeholder="请输入关键字查找,支持模糊搜索" hide-no-data :loading="isLoading" :search-input.sync="gz_dwqch">
                  <template v-slot:append-outer>
                    <v-slide-x-reverse-transition mode="out-in">
                      <v-icon color="info" @click="searchDw" v-text="'mdi-database-search'"></v-icon>
                    </v-slide-x-reverse-transition>
                  </template>
                </v-autocomplete>
              </v-col>
              <v-col cols="12">
                <v-text-field label="上级单位统一社会信用代码" prepend-icon="mdi-badge-account-horizontal-outline" required dense :rules="Idrules" v-model="gz_zjhm" disabled></v-text-field>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <!-- <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="#6595f4" @click="()=>$router.push('/user/jcgzunit')" small dark>
            解除挂载上级单位
          </v-btn>
        </v-card-actions> -->
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="error" text @click="dialog = false">
            取消
          </v-btn>
          <v-btn color="success" text @click="gzShare">
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
  <!-- </v-touch> -->
</template>
<script>

export default {
  name: 'myunit',
  data: () => {
    return {
      versionType: window.baseConfig.versionType,
      //登录人个人序号
      grInfo: {},
      dwqch: '',
      zjhm: '',
      lxdh: '',
      wxno: '',
      dwlb: '',
      sshy: '',
      dz: '',
      valid: true,
      Wxnorules: [v => !!v || '微信号不能为空'],
      Lxdzrules: [v => !!v || '联系地址不能为空'],
      dwxh: '',
      shm: '',
      dqdwlb: '',
      //邀请成员
      memberData: [],
      //个人序号
      grxh: '',
      disabled: true,
      index: '',
      grlb: [],
      isadmin: 0,
      //判断是不是单位管理员
      memberShow: false,
      //判断是不是法定代表人
      adminshow: false,
      //判断是不是普通成员
      usershow: true,
      //角色切换
      item: -1,
      items: [],
      //不是消费者
      nousershow: true,
      //活动状态
      hdzt: '',
      grqch: '',
      //法定代表人
      fddbrzjhm: '',
      //法定代表人和单位管理员为同一种的情况
      fddwtogether: '',
      //单位负责人
      yhdwfzr: '',
      //拥有角色
      dqidArr: [],
      //单位成员分页展示
      currPageNo: 1,
      pageTotal: 1,
      dialog: false,
      valid_gz: true,
      Idrules: [v => !!v || "不能为空"],
      gz_dwqch: '',
      gz_zjhm: '',
      states: [],
      isLoading: false,
      //如果fjdwxh有值 表示是子单位 不展示权限管理按钮
      fjdwxh: null,
      fjdwqch: null,
      //是否存在子单位
      isHaveChildUnit: false,
      //单位列表进行分页
      dqDwListTotal: 1,//当前单位列表总长度,
      dqDwcurrPageNo: 1,//当前单位列表页
      queryDwqch: '',
      queryGrqch:'',
      searchShow: true,
    };
  },
  beforeCreate() {
    document.addEventListener('plusready', this.plusReady, false)
  },
  async mounted() {
    //重新加载以后清除掉  vuex中不需要加载的参数
    await this.$store.commit("appBar/clearNokeepdata", 'myunit')
    await this.getGrInfoFn(async () => {
      await this.init();
      //获取子单位
      await this.$http.post('/organization/getChildDw', {
        fjdwxh: this.dwxh
      }).then(res => {
        if (res && JSON.stringify(res) != "{}") {
          this.isHaveChildUnit = true
        }
      })
    })
  },
  methods: {
    handleWxnoInput(val){
      this.wxno=val
    },
    handleDzInput(val){
      this.dz=val
    },
    editBhfr(){
      this.$router.push('/editfr');
    },
    //模糊查人
    async searchPersonByGrqch(){
      if (this.queryGrqch) {
        await this.$http.post('/organization/management/getAllPerson', {
          currPageNo: 1,
          pageSize: 100,
          query:{
            grqch: this.queryGrqch
          }
        }).then(res => {
          if(res.rows.length>0){
            this.queryGrqch=''
            this.memberData = res.rows;
          }else{
            this.$confirm('搜索信息不存在!',[{
              text:'知道了',
              onPress:()=>{
                this.queryGrqch=''
              }
            }])
          }
        });
      } else {
        await this.$http.post('/organization/management/getAllPerson', {
          currPageNo: this.currPageNo,
          pageSize: 20,
          query:{
            grqch: this.queryGrqch
          }
        }).then(res => {
          if(res.rows.length>0){
            this.memberData = res.rows;
          }else{
            this.$confirm('搜索信息不存在!',[{
              text:'知道了'
            }])
          }
        });
      }
    },
    userManage() {
      this.$router.push('/userManage/unit')
    },
    weixinFn() {
      let u = navigator.userAgent;
      let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
      let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
      if (isIOS) {
        if (window.cordova) {
          window.cordova.InAppBrowser.open('http://test.mpay8.cn/pages/20230420/DMqDt8qeEJO5l2C.html', '_system');
        }
        // window.location.href="weixin://dl/business/?t=GpFzOMxuzua"
      } else {
        window.location.href = 'http://test.mpay8.cn/pages/20230420/DMqDt8qeEJO5l2C.html'
      }
      // if (window.plus) {
      //   this.plusReady()
      // } else {
      //   document.addEventListener('plusready', this.plusReady, false);
      // }
    },
    plusReady() {
      // APP-PLUS：仅出现在 App 平台下的代码
      /*eslint-disable*/
      plus.share.getServices(
        res => {
          let sweixin = null;
          for (let i in res) {
            if (res[i].id == 'weixin') {
              sweixin = res[i];
            }
          }
          alert('sweixin:',sweixin)
          //唤醒微信小程序
          if (sweixin) {
            sweixin.launchMiniProgram(
              {
                id: 'gh_54aec52edb07', //
                type: 0, //小程序版本  0-正式版； 1-测试版； 2-体验版。
                path: 'pages/component/index' //小程序的页面,用传的参数在小程序接值判断跳转指定页面
              },
              //目标小程序点击返回App后执行的回调,在此接收binderror="launchAppError"的参数
              res => {
                alert('执行成功')
                alert(res)
              },
              err => {
                alert('执行失败')
                alert(err)
              }
            );
          }
        }
      )
    },
    selectplsq() {
      //跳转新界面
      this.$router.push('/user/myunit/plsq')
    },
    selectqbxz() {
      //跳转新界面
      this.$router.push('/user/myunit/allplsq')
    },
    //查找单位
    searchDw() {
      if(this.gz_dwqch){
        this.isLoading = true
        this.$http.post('/organization/getExaminedDwList', {
          dwqch: this.gz_dwqch,
        }).then(res => {
          console.log(res)
          this.isLoading = false
          this.states = res
        })
      }else{
        this.$confirm('请至少输入一个关键字',[{
          text:'知道了'
        }])
      }
    },
    //挂载弹窗
    mountUnit() {
      this.dialog = true
    },
    //新增单位
    addNewUnit() {
      if (this.versionType.indexOf('重庆') != -1) {
        this.$confirm('是否确认为法定代表人审核新增单位?', [
          {
            text: '否',
          },
          {
            text: '是',
            onPress: () => {
              this.$router.push({ path: '/unitregister' });
            }
          }
        ])
      } else {
        this.$router.push({ path: '/unitregister' });
      }
    },
    //更新配偶信息
    async updateSpouse() {
      this.$confirm(`若结果不准确，请联系工作人员！`, [
        {
          text: '取消',
          onPress: () => {

          }
        },
        {
          text: '确定',
          onPress: () => {
            this.$http.post(`/family/updateFamilyMenbers`, { grqch: this.grInfo.grqch, zjhm: this.grInfo.zjhm }).then(async res => {
              await this.init();
            })
          }
        }
      ])
    },
    //挂载分享
    async gzShare() {
      this.dialog = false
      if (this.$refs.form_gz.validate()) {
        let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
        let shareConfig = {
          config4: `请所要挂载单位的(管理员/法定代表人)扫描此二维码`,
          config3: `请使用APP应用扫描此二维码`
        };
        let sessionId = 'shareConfig_' + this.$bit.uuid();
        await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
        await this.$loading.hide();
        this.$bit.router.replace('/share', {
          share: encodeURIComponent(`bitscan/user/gzunit?dwxh=${grInfo.dwinfo.dwxh}&gz_dwqch=${this.gz_dwqch}&gz_zjhm=${this.gz_zjhm}`),
          shareType: sessionId
        });
      }
    },
    //初始化函数
    async init() {
      if (this.grInfo.grxh) {
        await this.$http.get(`/v1/user/getGrByGrxh?grxh=${this.grInfo.grxh}`).then(res => {
          //单点登录 如果有这些信息则跳回主页
          if (res.wxno && res.dz && sessionStorage.getItem('thirdLogin')) {
            sessionStorage.removeItem('thirdLogin');
            this.$router.replace('/index');
          } else {
            this.wxno = res.wxno;
            this.dz = res.dz;
          }
        });
        await this.$http.post('/v1/user/getSsdwlbByGrxhPage', {
          currPageNo: 1,
          pageSize: 20,
          dwqch: ""
        }).then(res => {
          console.log(123, res);
          this.items = res.rows;
          this.dqDwListTotal = res.pageTotal
          this.dqDwcurrPageNo = res.currPageNo
        });
        //this.items=JSON.parse(localStorage.getItem('_ssdwlb'))

        await this.$http.get('/v1/user/getDqdwlbByGrxh').then(res => {
          console.log(res);
          this.hdzt = res[0].zt;
          this.isadmin = res[0].isadmin;
          this.dqdwlb = res[0].dwlb;
          this.fjdwxh = res[0].fjdwxh;
          this.fjdwqch = res[0].fjdwqch;
        });
        if (this.$route.query.dwxh) {
          let grxh = '';
          this.items.forEach(v => {
            console.log('测试一下是否输出信息');
            if (v.dwxh == this.$route.query.dwxh) {
              grxh = v.grxh;
            }
          });
          await this.$loading.show();
          await this.$http
            .get(`/sys/login/changeRoleType?grxh=${grxh}`, { bitload: false })
            .then(async res1 => {
              await this.$bit.storage.clear();
              await this.$bit.session.clear();
              await this.$bit.storage.setItem('isLogin', true);
              await this.$bit.storage.setItem('isToken', res1);
              await this.$store.commit('isLogin', true);
              await this.$store.commit('isToken', res1);
              await this.$api.getGrInfo().then(async res => {
                res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
                //存到vuex
                await this.$store.commit('userInfo/set', res);
                await this.$loading.hide();
              });
            })
            .catch(async err => {
              await this.$loading.hide();
              await this.$bit.storage.clear();
              await this.$bit.session.clear();
              await this.$confirm('角色切换失败,请重新登录.014MDX', [
                {
                  text: '知道了',
                  onPress: async () => {
                    if (window.baseConfig.versionType == '体验区') {
                      await this.$router.replace('/login');
                    }
                  }
                }
              ]);
            });
        }
        if (localStorage['isLogin'] !== undefined) {
          // await this.$http.get("/v1/user/getSession").then((res) => {
          //9.22
          if (this.grInfo.dwinfo !== undefined) {
            this.dwqch =
              this.grInfo.dwinfo.dwqch.indexOf('有房家庭') !== -1
                ? this.grInfo.dwinfo.dwqch.replace('有房家庭', '购房家庭和有房家庭')
                : this.grInfo.dwinfo.dwqch.indexOf('有房单位') !== -1
                  ? this.grInfo.dwinfo.dwqch.replace('有房家庭', '购房企业和有房企业')
                  : this.grInfo.dwinfo.dwqch;
            this.zjhm = this.grInfo.dwinfo.zjhm;
            this.dwlb =
              this.grInfo.dwinfo.dwlb.indexOf('有房家庭') !== -1
                ? '购房家庭和有房家庭'
                : this.grInfo.dwinfo.dwlb.indexOf('有房单位') !== -1
                  ? '购房企业和有房企业'
                  : this.grInfo.dwinfo.dwlb.indexOf('住建/房管') !== -1
                    ? '住建/房管局'
                    : this.grInfo.dwinfo.dwlb.indexOf('权籍调查企业') !== -1
                      ? '权调企业'
                      : this.grInfo.dwinfo.dwlb;
            this.sshy = this.grInfo.dwinfo.sshy;
            this.dwxh = this.grInfo.dwinfo.dwxh;
            this.$http.post('/organization/management/getAllPerson', {
              currPageNo: this.currPageNo
            }).then(res => {
              this.memberData = res.rows;
              this.pageTotal = res.pageTotal;
              let zjhm = this.grInfo.encryption;
              this.memberData.forEach(v => {
                if (v.zjhm === zjhm) {
                  this.dqidArr.push({
                    roleid: v.roleid,
                    grdwj: v.grdwj,
                    grxh: v.grxh
                  });
                  this.grlb.push(v.grdwj);
                  if (v.roleid == 50) {
                    this.memberShow = true;
                    this.adminshow = false;
                    this.usershow = false;
                  } else if (v.roleid == 51 || v.roleid == 52) {
                    this.adminshow = true;
                    this.memberShow = false;
                    this.usershow = false;
                  } else {
                    this.adminshow = false;
                    this.memberShow = false;
                    this.usershow = true;
                  }
                }
                if (v.roleid == 51) {
                  this.fddbrzjhm = v.grxh;
                  //2021-12-05
                  if (v.lxdh == JSON.parse(localStorage.getItem('_userinfo')).lxdh) {
                    this.fddwtogether = JSON.parse(localStorage.getItem('_userinfo')).grxh
                  }
                }
                if (v.roleid == 52) {
                  this.yhdwfzr = v.grxh;
                }
              });
              console.log(5122, this.dqidArr);
              //判断当前登陆人是不是在这一页 若不是 继续循环 直到找到当前登陆人为止
              if (this.dqidArr.length == 0) {
                for (let i = 2; i < this.pageTotal + 1; i++) {
                  this.$http
                    .post('/organization/management/getAllPerson', {
                      currPageNo: i
                    })
                    .then(res => {
                      let memberData = res.rows;
                      let zjhm = this.grInfo.encryption;
                      memberData.forEach(v => {
                        if (v.zjhm === zjhm) {
                          this.dqidArr.push({
                            roleid: v.roleid,
                            grdwj: v.grdwj,
                            grxh: v.grxh
                          });
                          this.grlb.push(v.grdwj);
                          if (v.roleid == 50) {
                            this.memberShow = true;
                            this.adminshow = false;
                            this.usershow = false;
                          } else if (v.roleid == 51 || v.roleid == 52) {
                            this.adminshow = true;
                            this.memberShow = false;
                            this.usershow = false;
                          } else {
                            this.adminshow = false;
                            this.memberShow = false;
                            this.usershow = true;
                          }
                        }
                        if (v.roleid == 51) {
                          this.fddbrzjhm = v.grxh;
                          //2021-12-05
                          if (v.lxdh == JSON.parse(localStorage.getItem('_userinfo')).lxdh) {
                            this.fddwtogether = JSON.parse(localStorage.getItem('_userinfo')).grxh
                          }
                        }
                        if (v.roleid == 52) {
                          this.yhdwfzr = v.grxh;
                        }
                      });
                    });
                }
              }
            });
          } else {
            this.nousershow = false;
            this.$confirm('游客角色下,可注册/绑定新单位.014MDX', [
              {
                text: '前往注册',
                onPress: () => {
                  this.$router.push({ path: '/unitregister' });
                }
              },
              {
                text: '暂不需要'
              }
            ]);
          }
          // });
          let dqjs = this.grInfo.dwinfo
            ? this.grInfo.dwinfo.dwlb.indexOf('有房家庭') !== -1
              ? '购房家庭和有房家庭'
              : this.grInfo.dwinfo.dwlb.indexOf('有房单位') !== -1
                ? '购房企业和有房企业'
                : this.grInfo.dwinfo.dwlb.indexOf('住建/房管') !== -1
                  ? '住建/房管局-' + this.grInfo.dwinfo.dwqch
                  : this.grInfo.dwinfo.dwlb.indexOf('权籍调查企业') !== -1
                    ? '权调企业-' + this.grInfo.dwinfo.dwqch
                    : this.grInfo.dwinfo.dwlb + '-' + this.grInfo.dwinfo.dwqch
            : '游客';
          this.grInfo.grqch=this.$bit.desensitizeName(this.grInfo.grqch)
          let dqgr = this.grInfo.grqch;
          let dq_dw_data = {
            dqjs: dqjs,
            dqgr: dqgr
          }
          sessionStorage.setItem('dq_dw_data', JSON.stringify(dq_dw_data))
          this.$emit('dqdata', dqjs, dqgr)
        } else {
          this.$router.push('login');
        }
        //单位列表去重
        let hash = {};
        this.items = this.items.reduce((preVal, curVal) => {
          hash[curVal.dwxh] ? '' : (hash[curVal.dwxh] = true && preVal.push(curVal));
          return preVal;
        }, []);
        //单位列表不展示游客角色
        this.items.forEach((v, i) => {
          if (v.dwlb == '消费者') {
            this.items.splice(i, 1)
          }
        })
        //汉中不展示有房家庭
        if (this.versionType.indexOf('汉中') != -1) {
          this.items.forEach((v, i) => {
            //汉中不展示有房家庭
            if (v.dwlb.indexOf('有房家庭') != -1) {
              this.items.splice(i, 1)
            }
          })
        }
        //当前单位对应
        this.items.map((v, i) => {
          if (v.dwxh === this.dwxh) {
            this.item = i;
            return
          }
        });
      } else {
        await this.$loading.hide()
        await this.$confirm('获取登录信息失败,请退出重新进入', [{ text: '知道了' }])
      }
    },
    //获取个人信息
    async getGrInfoFn(callback) {
      await this.$loading.show();
      await this.$api.getGrInfo().then(async res => {
        res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
        //存到vuex
        await this.$store.commit("userInfo/set", res);
        this.grInfo = res.userinfo;
        if (callback) {
          callback();
        }
      }).catch(async err => {
        await this.$loading.hide();
        await this.$confirm('获取个人信息失败,请退出重新进入!', [{ text: '知道了' }])
      });
    },
    //更改法定代表人
    async editfr() {
      // this.$router.push('/editfr');
      let company=[
        "开发企业",
        "银行",
        "经纪企业",
        "担保企业",
        "保证企业",
        "测绘企业",
        "权籍调查企业",
        "政策性企业",
        "设计企业",
        "施工企业",
        "监理企业",
        "物管企业",
        "装修企业",
        "勘查企业",
        "勘测企业",
        "租赁企业",
      ]
      let goverment=[
        "住建/房管",
        "资规局",
        "行政审批局",
        "法院",
        "牵头单位",
        "公积金中心",
      ]
      if(company.indexOf(this.grInfo.dqdwlb)!=-1){
              await this.$http.post("/adimsg/getEnterpriseInfo", {
          name: this.grInfo.dwinfo.dwqch,
          tyshxydm: this.grInfo.dwinfo.zjhm,
        }).then(async res=>{
          console.log(res)
          if (res.type == "success" && JSON.stringify(res.data) == "{}") {
                this.$confirm("未在市场管理监督系统查询到单位信息.014MDX", [
                  {
                    text: "知道了"
                  }
                ]);
              } else if (res.type == "fail") {
                this.$confirm("未在市场管理监督系统查询到单位信息.014MDX", [
                  {
                    text: "知道了"
                  },
                ]);
              } else {
                let dq_dwqch = res.data.YWXX.QYMC;
                let dq_zjhm = res.data.YWXX.TYSHXYDM;
                let dq_fr = res.data.YWXX.FDDBR;
                if (this.grInfo.grqch == dq_fr) {
            // await window.bitPlugins.bitKyc({
            //     grqch: this.grInfo.grqch,//姓名
            //     zjhm: this.grInfo.zjhm//身份证号
            // }).then(async res=>{
            //   if(res.msg == "活体核验成功"){
                //人脸识别
                await this.$http
                  .post("/organization/updateFddbrFromDwxh", {
                    dwqch: dq_dwqch,
                    dwlb: this.grInfo.dqdwlb,
                    zjhm: dq_zjhm,
                  })
                  .then((res2) => {
                    this.$confirm("更改成功!", [
                      {
                        text: "知道了"
                      },
                    ]);
                  });
              // }
              // }).catch(err=>{
              //   this.$message.error(err);
              // })
                }else{
                  this.$confirm("您不是该单位下的法定代表人,无法更改!", [
                    {
                      text: "知道了"
                    },
                  ]);
                }
              }
        })
      }else if(goverment.indexOf(this.grInfo.dqdwlb)!=-1){
            await this.$http.post(`/adiAllPost/dsj-bb-sydwxzjg`, {
                //adiAllPost/dsj-bb-xzjgxxcx 行政机关
                //adiAllPost/dsj-bb-sydwxx 事业单位
                //adiAllPost/dsj-bb-sydwxzjg 行政机关、事业单位统一接口
                name: this.grInfo.dwinfo.dwqch,
                tyshxydm: this.grInfo.dwinfo.zjhm,
              }).then(async res => {
              if (
                  !res.multiThreadResponses[1].YWXX
                  // (JSON.stringify(res.multiThreadResponses[0]) == "{}" &&JSON.stringify(res.multiThreadResponses[1]) == "{}")||((!res.multiThreadResponses[0].adi_trackValue)&&(!res.multiThreadResponses[1].adi_trackValue))
                ) {
                  this.$confirm("未在市场管理监督系统查询到单位信息.014MDX", [
                    {
                      text: "知道了"
                    }
                  ]);
                } else {
                  await res.multiThreadResponses.forEach(async (v) => {
                    if (v.YWXX) {
                      let dq_dwqch = v.YWXX.JGMC;
                      let dq_zjhm = v.YWXX.TYSHXYDM;
                      let dq_fr = v.YWXX.FZR;
                      if (this.grInfo.grqch == dq_fr) {
                      await this.$http
                        .post("/organization/updateFddbrFromDwxh", {
                          dwqch: dq_dwqch,
                          dwlb: this.grInfo.dqdwlb,
                          zjhm: dq_zjhm,
                        })
                        .then((res2) => {
                          this.$confirm("更改成功!", [
                            {
                              text: "知道了"
                            },
                          ]);
                        });
                      }
                    }
                  });
                }
              })
      }
    },
    //保存微信号、联系地址
    async saveGrData() {
      if (this.$refs.form.validate()) {
        await this.$http
          .post('/v1/user/changeUserInfo', {
            grxh: this.grInfo.grxh,
            wxno: this.wxno,
            dz: this.dz
          })
          .then(res => {
            this.$confirm('修改成功', [
              {
                text: '知道了',
                onPress: () => {
                  this.$router.replace('/index');
                }
              }
            ]);
          });
      }
    },
    //切换页数
    async changePage() {
      await this.$http
        .post('/organization/management/getAllPerson', {
          currPageNo: this.currPageNo
        })
        .then(res => {
          this.memberData = res.rows;
          if (this.dqidArr.length == 0) {
            let zjhm = this.grInfo.encryption;
            this.memberData.forEach(v => {
              if (v.zjhm === zjhm) {
                this.dqidArr.push({
                  roleid: v.roleid,
                  grdwj: v.grdwj,
                  grxh: v.grxh
                });
                this.grlb.push(v.grdwj);
                if (v.roleid == 50) {
                  this.memberShow = true;
                  this.adminshow = false;
                  this.usershow = false;
                } else if (v.roleid == 51 || v.roleid == 52) {
                  this.adminshow = true;
                  this.memberShow = false;
                  this.usershow = false;
                } else {
                  this.adminshow = false;
                  this.memberShow = false;
                  this.usershow = true;
                }
              }
              if (v.roleid == 51) {
                this.fddbrzjhm = v.grxh;
                //2021-12-05
                if (v.lxdh == JSON.parse(localStorage.getItem('_userinfo')).lxdh) {
                  this.fddwtogether = JSON.parse(localStorage.getItem('_userinfo')).grxh
                }
              }
              if (v.roleid == 52) {
                this.yhdwfzr = v.grxh;
              }
            });
          }
        });
    },
    //切换单位页
    async changePageDw() {
      await this.$http.post('/v1/user/getSsdwlbByGrxhPage', {
        currPageNo: this.dqDwcurrPageNo,
        pageSize: 20,
        dwqch: ""
      }).then(res => {
        this.items = res.rows;
        //单位列表去重
        let hash = {};
        this.items = this.items.reduce((preVal, curVal) => {
          hash[curVal.dwxh] ? '' : (hash[curVal.dwxh] = true && preVal.push(curVal));
          return preVal;
        }, []);
        //单位列表不展示游客角色
        this.items.forEach((v, i) => {
          if (v.dwlb == '消费者') {
            this.items.splice(i, 1)
          }
        })
        //当前单位对应
        this.items.map((v, i) => {
          if (v.dwxh === this.dwxh) {
            this.item = i;
            return
          }
        });
      });
    },
    async selectDwFn() {
      if (!this.queryDwqch) {
        await this.$http.post('/v1/user/getSsdwlbByGrxhPage', {
          currPageNo: this.dqDwcurrPageNo,
          pageSize: 20,
          dwqch: this.queryDwqch
        }).then(res => {
          this.items = res.rows;
          this.searchShow = true
          //单位列表去重
          let hash = {};
          this.items = this.items.reduce((preVal, curVal) => {
            hash[curVal.dwxh] ? '' : (hash[curVal.dwxh] = true && preVal.push(curVal));
            return preVal;
          }, []);
          //单位列表不展示游客角色
          this.items.forEach((v, i) => {
            if (v.dwlb == '消费者') {
              this.items.splice(i, 1)
            }
          })
          //当前单位对应
          this.items.map((v, i) => {
            if (v.dwxh === this.dwxh) {
              this.item = i;
              return
            }
          });
        });
      }
    },
    //查找单位
    async searchDwByDwqch() {
      if (this.queryDwqch) {
        await this.$http.post('/v1/user/getSsdwlbByGrxhPage', {
          currPageNo: 1,
          pageSize: 100,
          dwqch: this.queryDwqch
        }).then(res => {
          this.items = res.rows;
          this.searchShow = false
          //单位列表去重
          let hash = {};
          this.items = this.items.reduce((preVal, curVal) => {
            hash[curVal.dwxh] ? '' : (hash[curVal.dwxh] = true && preVal.push(curVal));
            return preVal;
          }, []);
          //单位列表不展示游客角色
          this.items.forEach((v, i) => {
            if (v.dwlb == '消费者') {
              this.items.splice(i, 1)
            }
          })
          //当前单位对应
          this.items.map((v, i) => {
            if (v.dwxh === this.dwxh) {
              this.item = i;
              return
            }
          });
        });
      } else {
        await this.$http.post('/v1/user/getSsdwlbByGrxhPage', {
          currPageNo: this.dqDwcurrPageNo,
          pageSize: 20,
          dwqch: this.queryDwqch
        }).then(res => {
          this.items = res.rows;
          this.searchShow = true
          //单位列表去重
          let hash = {};
          this.items = this.items.reduce((preVal, curVal) => {
            hash[curVal.dwxh] ? '' : (hash[curVal.dwxh] = true && preVal.push(curVal));
            return preVal;
          }, []);
          //单位列表不展示游客角色
          this.items.forEach((v, i) => {
            if (v.dwlb == '消费者') {
              this.items.splice(i, 1)
            }
          })
          //当前单位对应
          this.items.map((v, i) => {
            if (v.dwxh === this.dwxh) {
              this.item = i;
              return
            }
          });
        });
      }
    },
    //查询意见
    selectYj(e, ywbh, hdwz) {
      //阻止冒泡
      e.stopPropagation();
      this.$router.replace(`/user/myunit/selectyj?ywbh=${ywbh}&hdwz=${hdwz}`);
    },
    //录入未成年子女信息
    writeData() {
      this.$router.replace('/user/myunit/wcndata');
    },
    //邀请成员
    async visitMember() {
      let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
      let shareConfig = {
        config4: `${grInfo.grqch}(${grInfo.grlb === '用户' ? '单位管理员' : '法定代表人'}),邀请你加入${grInfo.dwinfo.dwlb.indexOf('有房家庭') !== -1
          ? '购房家庭和有房家庭'
          : grInfo.dwinfo.dwlb.indexOf('有房单位') !== -1
            ? '购房企业和有房企业'
            : grInfo.dwinfo.dwlb.indexOf('住建/房管') !== -1
              ? '住建/房管局'
              : grInfo.dwinfo.dwlb.indexOf('权籍调查企业') !== -1
                ? '权调企业'
                : grInfo.dwinfo.dwlb
          }
        -
        ${grInfo.dwinfo.dwqch.indexOf('有房家庭') !== -1
            ? grInfo.dwinfo.dwqch.replace('有房家庭', '')
            : grInfo.dwinfo.dwqch.indexOf('有房单位') !== -1
              ? grInfo.dwinfo.dwqch.replace('有房单位', '')
              : grInfo.dwinfo.dwqch
          }`,
        config3: `请使用APP应用扫描此二维码`
      };
      let sessionId = 'shareConfig_' + this.$bit.uuid();
      await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
      await this.$loading.hide();
      this.$bit.router.replace('/share', {
        share: encodeURIComponent(`bitscan/user/joinunit?dwid=${grInfo.dwinfo.dwid}&dwqch=${grInfo.dwinfo.dwqch}`),
        shareType: sessionId
      });
    },
    //解除绑定
    unbind() {
      this.$confirm('确认解除单位绑定.014MDX', [
        { text: '取消' },
        {
          text: '确认',
          onPress: () => {
            this.$http.get('/v1/user/account/unbindOrg').then(res => {
              this.$confirm('解除单位绑定成功,请重新登录.014MDX', [
                {
                  text: '重新登录',
                  onPress: () => {
                    //清除后台token
                    let tempSelectList = this.$bit.storage.getItem('tempSelectList');
                    this.$http.get('/sys/login/logout').then(res => {
                      this.$bit.storage.clear();
                      this.$bit.session.clear();
                      this.$router.push('/login');
                    });
                  }
                }
              ]);
            });
          }
        }
      ]);
    },
    //选中成员
    sureMember(i, grxh, roleid, grdwj, grqch) {
      console.log(i, grxh, roleid, grdwj, grqch, this.grlb)
      this.grqch = grqch;
      if (this.grlb.indexOf('法定代表人') != -1|| this.grlb.indexOf('单位负责人') != -1) {
        if (this.index !== i && grdwj !== '法定代表人' && grdwj !== '单位负责人') {
          this.disabled = false;
          this.index = i;
          this.grxh = grxh;
        } else {
          this.disabled = true;
          this.index = '';
        }
      } else if (this.grlb.indexOf('单位管理员' != -1)) {
        if (this.index !== i && !roleid) {
          this.disabled = false;
          this.index = i;
          this.grxh = grxh;
        } else {
          this.disabled = true;
          this.index = '';
        }
      }
    },
    //权限管理
    authorRity() {
      this.$router.replace(`/user/myunit/treeview?grxh=${this.grxh}`);
    },
    //设为单位管理员
    setadmin() {
      this.$http
        .post('/organization/management/grantOrgAdmin', {
          userids: [this.grxh]
        })
        .then(res => {
          this.$message.success(res);
          this.init();
        });
    },
    //取消单位管理员
    retadmin() {
      this.$http
        .post('/organization/management/unAuthAdmin', {
          userids: [this.grxh]
        })
        .then(res => {
          this.$message.success(res);
          this.init();
        });
    },
    //移除成员
    async detach() {
      // if (this.dqdwlb.indexOf('有房家庭') !== -1 || this.dqdwlb.indexOf('研发人员') !== -1 || this.dqdwlb.indexOf('体验用户') !== -1 || this.dqdwlb.indexOf('公积金') !== -1) {
      console.log(this.index);
      this.$confirm('确认移除成员.014MDX', [
        { text: '取消' },
        {
          text: '确认',
          onPress: () => {
            this.$http
              .post('/organization/management/removeUser', {
                grxh: this.grxh,
                dwxh: this.dwxh
              })
              .then(res => {
                this.disabled = true;
                let newarr = [];
                newarr.push(this.memberData[this.index]);
                this.memberData = this.memberData.filter(item => {
                  let list = newarr.map(v => v.grxh);
                  return !list.includes(item.grxh);
                });
              });
          }
        }
      ]);
      // } else {
      //   let dqgrqch = this.grInfo.grqch;
      //   let shareConfig = {
      //     config3: this.yhdwfzr !== '' ? `请分享此二维码给单位负责人审核` : `请分享此二维码给法定代表人审核`
      //   };
      //   let sessionId = 'shareConfig_' + this.$bit.uuid();
      //   this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
      //   this.$bit.router.replace('/share', {
      //     share:
      //       this.yhdwfzr !== ''
      //         ? `bitscan/user/myunit/removeuser?grxh=${this.grxh}&grqch=${this.grqch}&dqgrqch=${dqgrqch}&yhdwfzr=${this.yhdwfzr}`
      //         : `bitscan/user/myunit/removeuser?grxh=${this.grxh}&grqch=${this.grqch}&dqgrqch=${dqgrqch}&fddbrzjhm=${this.fddbrzjhm}&fddwtogether=${this.fddwtogether}`,
      //     shareType: sessionId
      //   });
      // }
    },
    //角色切换
    async loginFn(logData, dwlb, item = '') {
      console.log(item)
      if (item && item.ywmcxh == '7643' && item.zt == '审核中') {
        if (item.hdwzh == '尾活动') {
          this.$confirm('该单位已提交审核,请耐心等待!', [{
            text: '知道了'
          }])
        } else if (item.hdwzh == '首活动') {
          this.$confirm('请依次点击“个人-首页-我的业务”进行查看详情!', [{
            text: '知道了'
          }])
        }
      } else {
        if (dwlb === '消费者') {
          this.nousershow = false;
        } else {
          this.nousershow = true;
        }
        await this.$loading.show();
        await this.$http
          .get(`/sys/login/changeRoleType?grxh=${logData}`, { bitload: false })
          .then(async res1 => {
            //2022-8-30 更换角色时不清除ykb的判断
            if (localStorage.getItem('isYKB')) {
              await this.$bit.storage.clear();
              await this.$bit.session.clear();
              await this.$bit.storage.setItem('isYKB', true);
            } else {
              await this.$bit.storage.clear();
              await this.$bit.session.clear();
            }
            await this.$bit.storage.setItem('isLogin', true);
            await this.$bit.storage.setItem('isToken', res1);
            await this.$store.commit('isLogin', true);
            await this.$store.commit('isToken', res1);
            let timer = setTimeout(async () => {
              clearTimeout(timer);
              await this.$api.getGrInfo().then(async res => {
                res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
                //存到vuex
                await this.$store.commit('userInfo/set', res);
                await this.$loading.hide();
                this.$eventBus.$emit("change", true)
                await this.$message.success('账号切换成功!');
                await this.$router.replace('/index');
              });
            }, 1000);
          })
          .catch(async err => {
            await this.$loading.hide();
            await this.$bit.storage.clear();
            await this.$bit.session.clear();
            await this.$confirm('角色切换失败,请重新登录.014MDX', [
              {
                text: '知道了',
                onPress: async () => {
                  if (window.baseConfig.versionType.indexOf('体验区') !== -1) {
                    await this.$router.replace('/login');
                  }
                }
              }
            ]);
          });
      }
    }
  }
};
</script>
<style scoped lang="scss">
.wrap {
  overflow-x: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}
.dqjs {
  color: red;
}
.selecttype {
  display: flex;
  width: 100%;
  height: 50px;
  justify-content: space-around;
  align-items: center;
}
.swtich {
  display: inline-block;
}
.search {
  display: flex;
  width: 100%;
  .search-text {
    width: 90%;
  }
  .search-btn {
    margin-left: 20px;
    width: calc(10% - 20px);
    min-width: 100px;
    height: 40px;
    background: #6595f4;
    border-radius: 20px;
    color: #fff;
  }
}
.grqchsearch{
  display: flex;
  width: 100%;
  padding-right: 16px;
  .search-text {
    width: 90%;
  }
  .search-btn {
    margin-left: 20px;
    width: calc(10% - 20px);
    min-width: 100px;
    height: 40px;
    background: #6595f4;
    border-radius: 20px;
    color: #fff;
  }
}
</style>
