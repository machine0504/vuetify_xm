<template>
  <div class="page-my-houses pa-4">
    <!-- 查询 -->
    <!-- <template>
				<div class="search-div">
					<div class="l">
					</div>
					<div class="r">
						<bit-input class="search-input zl" label="坐落" v-model="keyword.zl"></bit-input>
						<v-btn class="search-btn ml-2 mb-2" large color="primary" @click="searchFn"><v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>搜索</v-btn>
						<v-btn class="search-btn ml-2 mb-2" large color="primary" to="/user/entry"><v-icon size="20" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-home-edit</v-icon>录入房屋</v-btn>
					</div>
				</div>
    </template>-->
    <template v-if="!isLoad">
      <div class="my-houses-list mt-4 mt-md-8 mt-lg-10">
        <v-data-table
          class="bit-table"
          :headers="headers"
          :items="listData"
          item-key="listitem"
          :page="+currPageNo"
          :items-per-page="+pageSize"
          mobile-breakpoint="960"
          hide-default-footer
          fixed-header
        >
        <!-- 是否已查封 -->
        		<template v-slot:item.sfcf="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.sfcf == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfcf }}</span>
							<span v-else style="font-weight: 700;">{{ item.sfcf }}</span>
						</template>
					</template>
				
					<!-- 是否已抵押 -->
					<template v-slot:item.sfdy="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.sfdy == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfdy }}</span>
							<span v-else style="font-weight: 700;">{{ item.sfdy }}</span>
						</template>
					</template>
        		<!-- 备注 -->
					<template v-slot:item.bz="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.bz != ''" style="color: #ff5252;font-weight: 700;">{{ item.bz }}</span>
						</template>
					</template>
          <template v-slot:item.btns="{ item }">
            <!-- <v-btn class="ml-1 l0" color="primary" @click="goMapFn(item)">
							地图
							<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
            </v-btn>-->
            <v-btn class="ml-1 l0" color="primary" @click="housesDetail(item)">
              查看
              <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
            </v-btn>
          </template>
          <!-- 未获取到或匹配到数据 start -->
          <template v-slot:no-data>
            <bit-empty tip="未获取到数据"></bit-empty>
          </template>
          <template v-slot:no-results>
            <bit-empty tip="未匹配到数据"></bit-empty>
          </template>
          <!-- 未获取到或匹配到数据 end -->
        </v-data-table>
      </div>
    </template>
  </div>
</template>
<script>
export default {
  components: {},
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      isLoad: false,
      keyword: {},
      currPageNo: 1, //当前页
      pageSize: 10000, //每页显示多少
      pageTotal: 0, //总页数
      total: 0, //总数
      pageData:{
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
      headers: [],
      listData: [],
    };
  },
  async mounted() {
    let keyword = this.$bit.session.getItem("_keyword1")
      ? JSON.parse(this.$bit.session.getItem("_keyword1"))
      : {};
    this.keyword.zl = keyword.zl ? keyword.zl : "";
    if(this.$bit.deviceType=='Mobile'){
			this.pageData.pageSize = Math.ceil(window.innerHeight/300)?Math.ceil(window.innerHeight/300+1):5;
		}else{
			this.pageData.pageSize = Math.ceil(window.innerHeight/50)?Math.ceil(window.innerHeight/50):20;
		}
    await this.init();
  },
  async beforeRouteEnter(to, from, next) {
    if (from.path == "/user") {
      let session = sessionStorage || window.sessionStorage;
      session.removeItem("_keyword1");
    }
    next();
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.isLoad = true;
      this.listData = [];
      await this.getHousesListFn();
    },
    //获取房屋信息
    async getHousesListFn() {
      await this.$loading.show();
      this.$bit.session.setItem("_keyword1", JSON.stringify(this.keyword));
      await this.$http
        .post("/v2/business/bdc/house/list", {
          ...this.keyword,
          grqch: this.grInfo.dwinfo
            ? this.grInfo.dwinfo.dwqch.indexOf('有房家庭')!==-1?
            this.grInfo.dwinfo.dwqch.replace('有房家庭',''):this.grInfo.dwinfo.dwqch.indexOf('有房单位')!==-1?
            this.grInfo.dwinfo.dwqch.replace('有房单位',''):this.grInfo.dwinfo.dwqch
            : this.grInfo.grqch,
          zjhm: this.grInfo.dwinfo ? this.grInfo.dwinfo.zjhm : this.grInfo.zjhm,
          ...this.pageData
        })
        .then(async (res) => {
          if (res.length > 0) {
            this.headers = [
              {
                text: "权利人",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "grqch",
              },
              {
                text: "建筑面积(㎡)",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "95",
                value: "jzmj",
              },
              {
                text: "坐落",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "zl",
              },
              { text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
              { text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
              {
                text: "操作",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "btns",
              },
              {
                text: "备注",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "bz",
              }
            ];
            this.listData = res;
            this.isLoad = false;
            await this.$loading.hide();
          } else {
            await this.$loading.hide();
            this.isLoad = false;
          }
        });
    },
    //搜索
    async searchFn() {
      this.currPageNo = 1;
      this.init();
    },
    //地图
    goMapFn(item) {
      this.$bit.router.push("/mymap", {
        searchkey: item.hdjdydm ? item.hdjdydm : "",
      });
    },
    housesDetail(item) {
      console.log("item");
      console.log(item);
      this.$router.push({
        path: "/housesDetail",
        query: { item: item },
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.btn-div {
  display: flex;
  justify-content: flex-end;
  align-items: center;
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
