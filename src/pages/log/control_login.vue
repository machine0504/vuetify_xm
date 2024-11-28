<template>
  <div class="page-list pa-4">
    <div class="search-div">
	     <div class="r">设置工作时间</div>
      <div class="r">
		<bit-input class="search-input bdcdyh" label="上班时间" placeholder="格式如(8:30)" v-model="xtdlsbsj"></bit-input>
        <bit-input class="search-input bdcdyh" label="下班时间" placeholder="格式如(17:30)" v-model="xtdlxbsj"></bit-input>
		  <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="saveControlLoginSystem">
             保存
          </v-btn>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'list',
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
	  xtdlsbsj: '',
	  xtdlxbsj: ''
    };
  },
  async mounted() {
    await this.init();
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.getQuery();
    },
	async getQuery() {
	  this.$http.post("/system/queryControlLoginSystem", {}).then(async res => {
	    this.xtdlsbsj = res.xtdlsbsj;
		this.xtdlxbsj = res.xtdlxbsj;
	  })
	},
	saveControlLoginSystem() {
	  this.$http.post("/system/saveControlLoginSystem", {
		xtdlsbsj: this.xtdlsbsj,
		xtdlxbsj: this.xtdlxbsj
	  }).then(async res => {
	    this.$message.success("保存成功")
	    this.getQuery()
	  })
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
