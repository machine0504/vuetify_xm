<template>
  <div>
    <v-row class="pa-0 ma-0">
      <div class="top">核验结果</div>
      <div class="item" style="padding:12px 0 12px 12px;border-bottom: 1px dashed #777778;">
        <bit-title title="查档人信息"></bit-title>
      </div>
	  <div v-for="(cdr, index) in cdrInfoData" :key="'indexcdr_' + index">
	  		<v-card-text class="pa-2 pb-3 pt-1">
	  			<v-row class="pa-0 ma-0">
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="姓名" auto-grow disabled v-model="cdr.cxrgrqch"></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled auto-grow  v-model="cdr.cxrzjhm"></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="查档日期"  auto-grow disabled v-model="cdr.cxsj"></bit-input></v-col>
	  			</v-row>
	  		</v-card-text>
	  </div>
      <div class="item" style="padding:12px 0 12px 12px; border-bottom: 1px dashed #777778;">
		  <bit-title title="房屋信息"></bit-title>
      </div>
	  <div v-for="(fw, index) in fwInfoData" :key="'indexfw_' + index">
	  	<v-card outlined >
	  		<v-card-text class="pa-2 pb-3 pt-1">
	  			<v-row class="pa-0 ma-0">
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="姓名及证件号码"  auto-grow disabled  v-model="fw.xmzjhm"></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="权证号码" auto-grow disabled v-model="fw.hth"></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="不动产坐落"  auto-grow disabled v-model="fw.zl" ></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="用途"  auto-grow disabled v-model="fw.yt" ></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地性质" disabled auto-grow  v-model="fw.tdxz"></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="共有情况"  auto-grow disabled v-model="fw.gyqk"></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑面积"  auto-grow disabled v-model="fw.jzmj" suffix="平米"></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input  label="异议状态"  auto-grow disabled v-model="fw.yyzt"></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input  label="限制状态"  auto-grow disabled v-model="fw.xzzt"></bit-input></v-col>
	  				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input  label="抵押状态"  auto-grow disabled v-model="fw.dyzt"></bit-input></v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input  label="竣工日期"  auto-grow disabled v-model="fw.jgrq"></bit-input></v-col>
				</v-row>
	  		</v-card-text>
	  	</v-card>
	  </div>
    </v-row>
  </div>
</template>
<script>
export default {
  name: '',
  data() {
    return {
      ywbh: '',
	  cdrInfoData:[],
	  fwInfoData:[]
    }
  },
  mounted() {
    if (this.$route.query.ywbh) {
      this.ywbh = this.$route.query.ywbh
      this.getInfo()
    }
  },
  methods: {
    getInfo() {
      this.$loading.show()
      this.$http.post("/queryBjgrfwxx", { ywbh: this.ywbh }).then(res => {
		  this.cdrInfoData=res.cdrInfo;
		  this.fwInfoData=res.fwInfo;
        this.$loading.hide()
      })
    },
  },

}
</script>
<style scoped >
.top {
  height: 50px;
  width: 100%;
  text-align: center;
  background-color: #4485fd;
  color: #fff;
  line-height: 50px;
}
.box {
  padding: 12px;
  border-bottom: 1px dashed #777778;
  width: 100%;
}
.item {
  height: 30px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #777778;
}
</style>