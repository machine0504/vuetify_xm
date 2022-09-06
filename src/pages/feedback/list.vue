<template>
  <div class="page-list pa-4">
    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goQuesDetail()" v-if="grInfo.dqdwlb.indexOf('住建') == -1&&grInfo.dqdwlb.indexOf('资规') == -1">
      新增
    </v-btn>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" no-data-text="未查询到任何数据" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <template v-slot:item.wt="{ item }">
            <span>{{item.wt? item.wt.length>20? item.wt.slice(0,60)+'...':item.wt:''}}</span>
          </template>
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goQuesDetail(item)">
              查看详情
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="answer(item)" v-if="!item.jd&&(grInfo.dqdwlb.indexOf('住建') != -1 ||
              grInfo.dqdwlb.indexOf('资规局') != -1 ||
              grInfo.dqdwlb.indexOf('行政审批局') != -1 ||
              grInfo.dqdwlb.indexOf('税务局') != -1 ||
              grInfo.dqdwlb.indexOf('公积金中心') != -1)">
              回答
            </v-btn>
          </template>
        </v-data-table>
      </div>
    </template>
    <v-dialog v-model="dialog" max-width="500" class="bit-app-update">
      <v-card>
        <v-card-title>
          <span class="headline">解决方案</span>
        </v-card-title>
        <v-textarea solo label="请填写问题解决方案" v-model="content" rows="10" auto-grow :rules="content_rules"></v-textarea>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="saveAnswer">
            提交
          </v-btn>
          <v-btn color="primary" @click="cancel">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
		<template v-if="!codeShow">
			<div class="code-div-1" style="cursor: pointer;" @click="codeShow = true">
				<img :src="codeUrl" style="width: 50px;height: 50px"/>
			</div>
		</template>
		<template v-if="codeShow">
			<div class="code-div-2">
				<span style="padding: 5px 0;">进群沟通更便捷</span>
				<span style="position: absolute;top: 0;right: 5px;cursor: pointer;" title="关闭" @click="codeShow = false">
					<v-icon size="30" color="error">mdi-close</v-icon>
				</span>
				<img :src="codeUrl" style="width: 220px;height: 220px;margin-bottom: 5px;"/>
			</div>
		</template>
		
  </div>
</template>

<script>
export default {
  name: 'list',
  data() {
    return {
			codeShow:false,
			timer:null,
			codeUrl:window.baseConfig.baseUrl + `/common/QRCode?content=${encodeURIComponent('微信群')}`,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      headers: [],
      listData: [],
      dialog: false,
      currentQues: '',
      content: '',
      currentDate: '',
      content_rules: [(v) => {
        if (v) {
          return !!v
        } else {
          return '解决方案不能为空!'
        }
      }],
    };
  },
  async mounted() {
    await this.init();
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.listData = [];
      this.listTypeFn();
      this.getList()
      this.getCurrentDate()
    },
    listTypeFn() {
      this.headers = [
        { text: '序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'xh' },
        { text: '问题描述', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wt', },
        { text: '填写日期', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'txsj' },
        { text: '单位类别', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wtfl' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    async getList() {
      await this.$loading.show();
      let obj = {}
      if (this.grInfo.dqdwlb.indexOf('住建') == -1 &&
        this.grInfo.dqdwlb.indexOf('资规局') == -1 &&
        this.grInfo.dqdwlb.indexOf('行政审批局') == -1 &&
        this.grInfo.dqdwlb.indexOf('税务局') == -1 &&
        this.grInfo.dqdwlb.indexOf('公积金中心') == -1) {
        obj = {
          txrxh: this.grInfo.grxh,
          ywdyxh: 22315
        }
      } else {
        obj = {
          wtfl: this.grInfo.dqdwlb.indexOf('住建') == -1 ? this.grInfo.dqdwlb : '住建/房管局',
          ywdyxh: 22315
        }
      }
      this.$http.post("/wyd/findByParam", obj).then(async res => {
        this.listData = res;
				this.codeShow = true;
				this.timer = setTimeout(()=>{
					if(this.timer){
						clearTimeout(this.timer);
					}
					if(this.codeShow){
						this.codeShow = false;
					}
				},5000)
        await this.$loading.hide();
      })
    },
    async getCurrentDate() {
      this.now_year = new Date().getFullYear();
      this.now_month = new Date().getMonth() + 1;
      this.now_day = new Date().getDate();
      //now_time 当前日期
      let now_time = "";
      now_time += this.now_year;

      if (this.now_month < 10) {
        now_time += '-0' + this.now_month;
        if (this.now_day < 10) {
          now_time += '-0' + this.now_day;
        } else {
          now_time += '-' + this.now_day;
        }
      } else {
        now_time += '-' + this.now_month;
        if (this.now_day < 10) {
          now_time += '-0' + this.now_day;
        } else {
          now_time += '-' + this.now_day;
        }
      }
      this.currentDate = now_time
    },
    goQuesDetail(item) {
      if (item) {
        this.$router.push(`/feedBack?xh=${item.xh}`)
      } else {
        this.$router.push(`/feedBack`)
      }
    },
    answer(item) {
      this.currentQues = item
      this.dialog = true
    },
    cancel() {
      this.currentQues = ''
      this.dialog = false
    },
    saveAnswer() {
      if (this.content) {
        this.$http.post('/wyd/saveYjjyDf', {
          "xh": this.currentQues.xh,
          "jdsj": this.currentDate,
          "jd": this.content,
        }).then(async res => {
          this.$message.success(`提交成功`);
          this.currentQues = ''
          this.dialog = false
          this.getList()
        })
      } else {
        this.$message.error('解决方案不能为空！')
      }
    },
  }
};
</script>

<style lang="scss" scoped>
.code-div-1{
	outline: 1px solid transparent;
	width: 50px;
	height: 50px;
	position: fixed;
	top: calc(50% - 115px);
	right: 16px;
	z-index: 1;
	display: flex;
	flex-direction: column;
	justify-content: space-around;
	align-items: center;
}
.code-div-2{
	outline: 1px solid #ccc;
	width: 250px;
	height: 265px;
	position: fixed;
	top: calc(50% - 115px);
	right: 16px;
	z-index: 1;
	display: flex;
	flex-direction: column;
	justify-content: space-around;
	align-items: center;
}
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
