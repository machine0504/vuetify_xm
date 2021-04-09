<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 提示信息 -->
		<template>
			<div class="tip-div" ref="tipDiv">
				<!-- <template v-if="isMiddleman">
					<span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
					<span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
				</template> -->
			</div>
		</template>
		<!-- 查询 -->
		<template>
			<div class="search-div" ref="searchDiv">
				<div class="r">
					<!-- 存量房 -->
					<template v-if="ywdy.hddy.llywmc.indexOf('存量房') != -1">
						<bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
						<bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
					</template>
					<!-- 现房 -->
					<template v-if="ywdy.hddy.llywmc.indexOf('现房') != -1">
						<bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
						<bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
						<bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
					</template>
					<!-- 期房 -->
					<template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1">
						<bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
						<bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
					</template>
					<template>
						<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn1">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-card-account-details-outline</v-icon>
							读卡
						</v-btn>
					</template>
					<!-- 登记系统发起人员信息展示 -->
					<template v-if="userShow">
						<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="userMes">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-account</v-icon>
							人员信息展示
						</v-btn>
					</template>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn2">
						<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
			</div>
		</template>
		<!-- 多选 -->
		<template>
			<div ref="selectDiv" class="select-div">
				<v-switch v-if="versionType.indexOf('盐城')!=-1" class="bit-list-switch" v-model="showSelect" label="住宅+车库(车位)" @change="headerFn"></v-switch>
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div ref="resultDiv" class="result-div mt-1 mt-md-3 mt-lg-3" v-pullLoading:[listLoad]="pullLoadingFn">
				<v-data-table
					class="bit-table"
					:headers="headers"
					:items="listData"
					item-key="uuid"
					:page="pageData.currPageNo"
					:items-per-page="this.listData.length"
					mobile-breakpoint="960"
					hide-default-footer
					fixed-header
					:show-select="showSelect"
					:single-select="false"
					v-model="selected"
				>
					<template v-slot:header.data-table-select></template>
					<!-- 按钮 -->
					<template v-slot:item.btns="{ item }">
						<!-- 业务办理 房 -->
						<template v-if="ywdy.hddy.llywmc.indexOf('存量房') != -1 || ywdy.hddy.llywmc.indexOf('现房') != -1">
							<v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
								申请
								<v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
						<template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1">
							<v-btn class="ml-1 l0" color="primary" @click="goLPBFn(item)">
								楼盘表
								<v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
					</template>
							
					<!-- 是否已查封 -->
					<template v-slot:item.sfcf="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.sfcf == '是'" style="color: #ff5252; font-weight: 700">{{ item.sfcf }}</span>
							<span v-else style="font-weight: 700">{{ item.sfcf }}</span>
						</template>
					</template>
							
					<!-- 是否已抵押 -->
					<template v-slot:item.sfdy="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.sfdy == '是'" style="color: #ff5252; font-weight: 700">{{ item.sfdy }}</span>
							<span v-else style="font-weight: 700">{{ item.sfdy }}</span>
						</template>
					</template>
							
					<!-- 是否已落宗 -->
					<template v-slot:item.hdjdydm="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.hdjdydm && item.hdjdydm.length == 28" style="font-weight: 700">是</span>
							<span v-else style="color: #ff5252; font-weight: 700">否</span>
						</template>
					</template>
							
					<!-- 备注 -->
					<template v-slot:item.bz="{ item }">
						<template>
							<span v-if="item.bz" style="color: #ff5252">{{ item.bz }}</span>
						</template>
					</template>
							
					<!-- 多选车位勾选抵押 -->
					<template v-slot:item.sfcjdyyw="{ item }">
						<!-- 业务办理 房 -->
						<template v-if="ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1">
							<span v-if="(item.ghyt + '').indexOf('住宅') != -1">{{ sfcjdyywFn('是', item) }}</span>
							<span v-else>
								<v-radio-group v-model="item.sfcjdyyw" row>
									<v-radio label="是" value="是"></v-radio>
									<v-radio color="#ff5252" label="否" value="否" selected></v-radio>
								</v-radio-group>
							</span>
						</template>
					</template>
							
					<!-- 未获取到或匹配到数据 -->
					<template v-slot:no-data>
						<bit-empty tip=""></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip=""></bit-empty>
					</template>
				</v-data-table>
			</div>
		</template>
		<!-- 申请按钮 -->
		<div class="create-btn-div" v-if="showSelect"><span class="create-btn" title="申请" @click.prevent="goApplyFn1">申请</span></div>
		<!-- 单位列表 -->
		<template>
			<v-dialog v-model="dwlistDialog" scrollable  width="700px">
				<v-card>
					<v-card-title>
						<span style="color: ;font-size: 16px;">请选择身份</span>
						<v-spacer></v-spacer>
						<v-btn small depressed text color="error" @click="dwlistDialog = false"><span style="font-weight: 500;font-size: 20px;letter-spacing: 2px;">关闭</span></v-btn>
					</v-card-title>
					<v-card-text> 
					<v-list>
						<v-list-item-group>
							<v-list-item class="list-item" v-for="(item,index) in dwlistData" :key="index" @click="searchFn(item)">
								<span style="display: inline-block;letter-spacing: 1px;">
									{{item.grqch}}
								</span>
							</v-list-item>
						</v-list-item-group>
					</v-list>
					</v-card-text>
				</v-card>
			</v-dialog>
		</template>
		<!-- 人员展示列表 -->
		<v-dialog v-model="dialog" persistent max-width="600px">
      <v-card>
        <v-card-title>
          <span class="headline">设置页面</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
			  <v-col cols="12">
                <v-file-input
                  accept="image/*"
                  placeholder="请选择一张照片作为头像"
                  prepend-icon="mdi-camera"
                  label="工作人员照片"
                  dense
                  @change="imageFn($event)"
                ></v-file-input>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="工作人员姓名"
                  v-model="staff.staffname"
                  prepend-icon="mdi-account"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="工作人员工号"
                  v-model="staff.staffnumber"
                  prepend-icon="mdi-smart-card-outline"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="窗口号"
                  v-model="staff.staffmobile"
                  prepend-icon="mdi-card-account-phone-outline"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="dialog = false" x-large>
            关闭
          </v-btn>
          <v-btn color="blue darken-1" text @click="saveFn" x-large>
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
	</div>
</template>

<script>
export default {
	name: 'list_staff',
	components: {},
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			listLoad:true,
			pageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			headers: [],
			listData: [],
			showSelect: false,
			selected: [],
			ywxh: '',
			ywdy: {},
			searchData: {
				grqch: '',
				dqdwlb: '',
				zjhm: '',
				zl: ''
			},
			dwlistDialog:false,
			dwlistData:[],
			//一体机人员信息展示
			userShow:false,
			dialog:false,
			overlay:false,
			staff:{
				staffname:'',
				staffnumber:'',
				staffmobile:'',
				staffimage:''
			}
		};
	},
	created() {},
	watch: {},
	async mounted() {
		this.isLoad = true;
		if(this.$bit.deviceType=='Mobile'){
			let size1 = Math.ceil(window.innerHeight/300)+2;
			console.log('pagesize',size1)
			this.pageData.pageSize = size1>5?size1:5;
		}else{
			let size2 = Math.ceil(window.innerHeight/50)+2;
			console.log('pagesize',size2)
			this.pageData.pageSize = size2>20?size2:20;
		}
		this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
		if(this.$root.$children[0].$refs.externalDevices){
			this.externalDevices = this.$root.$children[0].$refs.externalDevices;
		}
		if(this.versionType.indexOf('盐城')!=-1){
			this.userShow=true
		}else{
			this.userShow=false
		}
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		next();
	},
	methods: {
		//上拉加载
		async pullLoadingFn(){
			if(this.listLoad==false){
				await this.$loading.show();
				this.pageData.currPageNo++;
				this.listLoad = true;
				if(this.ywdy.hddy.llywmc.indexOf('存量房') != -1){
					await this.getListDataCLFFn(this.searchData,true);
				}else if(this.ywdy.hddy.llywmc.indexOf('期房') != -1){
					await this.getListDataQFFn(this.searchData,true);
				}else if(this.ywdy.hddy.llywmc.indexOf('现房') != -1){
					await this.getListDataXFFn(this.searchData,true);
				}	
			}
		},
		//初始化
		async init(){
			if (this.$route.query.ywxh) {
				await this.$loading.show();
				this.ywxh = this.$route.query.ywxh;
				//资规发起 不初始赋值
				console.log('初始化...');
				this.pageData.currPageNo = 1;
				this.listData = [];
				await this.getYwdyFn(async () => {
					this.headerFn();
					this.isLoad = false;
					this.listLoad = false;
					await this.$loading.hide();
					this.btnTypeFn();
				});
			} else {
				this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(val){
			this.selected = [];
			if (val == void 0) {
				val = false;
			}
			if (val) {
				if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
					if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1 || this.ywdy.hddy.llywmc.indexOf('现房') != -1) {
						this.headers = [
							{text: '权利人',align: 'center',sortable: false,class: 'bit-table-header',value: 'grqch'},
							{text: '坐落',align: 'center',sortable: false,class: 'bit-table-header',value: 'zl'},
							{text: '是否已查封',align: 'center',sortable: false,class: 'bit-table-header',value: 'sfcf'},
							{text: '是否已抵押',align: 'center',sortable: false,class: 'bit-table-header',value: 'sfdy'},
							{text: '是否已落宗',align: 'center',sortable: false,class: 'bit-table-header',value: 'hdjdydm'},
							{text: '规划用途',align: 'center',sortable: false,class: 'bit-table-header',value: 'ghyt'},
							{text: '备注',align: 'center',sortable: false,class: 'bit-table-header',value: 'bz'},
							{text: '是否抵押',align: 'center',sortable: false,class: 'bit-table-header',value: 'sfcjdyyw'}
						];
					} else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1) {
						this.headers = [
							{text: '小区/院号',align: 'center',sortable: false,class: 'bit-table-header',width: '20%',value: 'xqyh'},
							{text: '坐落',align: 'center',sortable: false,class: 'bit-table-header',width: '30%',value: 'zl'},
							{text: '操作',align: 'center',sortable: false,class: 'bit-table-header',width: '20%',value: 'btns'}
						];
					}
				} else {
					if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1 || this.ywdy.hddy.llywmc.indexOf('现房') != -1) {
						this.headers = [
							{text: '权利人',align: 'center',sortable: false,class: 'bit-table-header',value: 'grqch'},
							{text: '坐落',align: 'center',sortable: false,class: 'bit-table-header',value: 'zl'},
							{text: '是否已查封',align: 'center',sortable: false,class: 'bit-table-header',value: 'sfcf'},
							{text: '是否已抵押',align: 'center',sortable: false,class: 'bit-table-header',value: 'sfdy'},
							{text: '是否已落宗',align: 'center',sortable: false,class: 'bit-table-header',value: 'hdjdydm'},
							{text: '规划用途',align: 'center',sortable: false,class: 'bit-table-header',value: 'ghyt'},
							{text: '备注',align: 'center',sortable: false,class: 'bit-table-header',value: 'bz'}
						];
					} else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1) {
						this.headers = [
							{text: '小区/院号',align: 'center',sortable: false,class: 'bit-table-header',width: '20%',value: 'xqyh'},
							{text: '坐落',align: 'center',sortable: false,class: 'bit-table-header',width: '30%',value: 'zl'},
							{text: '操作',align: 'center',sortable: false,class: 'bit-table-header',width: '20%',value: 'btns'
							}
						];
					}
				}
			} else {
				if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1 || this.ywdy.hddy.llywmc.indexOf('现房') != -1) {
					this.headers = [
						{text: '权利人',align: 'center',sortable: false,class: 'bit-table-header',value: 'grqch'},
						{text: '坐落',align: 'center',sortable: false,class: 'bit-table-header',value: 'zl'},
						{text: '是否已查封',align: 'center',sortable: false,class: 'bit-table-header',value: 'sfcf'},
						{text: '是否已抵押',align: 'center',sortable: false,class: 'bit-table-header',value: 'sfdy'},
						{text: '是否已落宗',align: 'center',sortable: false,class: 'bit-table-header',value: 'hdjdydm'},
						{text: '规划用途',align: 'center',sortable: false,class: 'bit-table-header',value: 'ghyt'},
						{text: '备注',align: 'center',sortable: false,class: 'bit-table-header',value: 'bz'},
						{text: '操作',align: 'center',sortable: false,class: 'bit-table-header',width: '20%',value: 'btns'}
					];
				} else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1) {
					this.headers = [
						{text: '小区/院号',align: 'center',sortable: false,class: 'bit-table-header',width: '20%',value: 'xqyh'},
						{text: '坐落',align: 'center',sortable: false,width: '30%',value: 'zl'},
						{text: '操作',align: 'center',sortable: false,class: 'bit-table-header',width: '20%',value: 'btns'}
					];
				}
			}
		},
		//根据ywxh获取业务定义
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if (callback) {
					callback();
				}
			});
		},
		//存量房获取数据
		async getListDataCLFFn(searchObj,connect) {
			await this.$http.post('/v2/business/bdc/house/list', { ...searchObj, ywxh: this.ywxh, houseType: '存量房' ,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}}, { bitload: false }).then(async res => {
				if(connect==true){
					this.listData = [...this.listData,...res.filter(val => {val.uuid = this.$bit.uuid();return val;})];
				}else{
					this.listData = res.filter(val => {val.uuid = this.$bit.uuid();return val;});
					this.isLoad = false;
				}
				await this.$loading.hide();
				this.listLoad = false;
				
			});
		},
		//期房获取数据
		async getListDataQFFn(searchObj, connect) {
			await this.$http.post('/businesslpb/getLpbZh1', { ...searchObj, ywxh: this.ywxh, ...this.pageData ,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}}, { bitload: false }).then(async res => {
				if(connect==true){
					this.listData = [...this.listData,...res.zh1.filter(val => {val.uuid = this.$bit.uuid();return val;})];
				}else{
					this.listData = res.zh1.filter(val => {val.uuid = this.$bit.uuid();return val;});
					this.isLoad = false;
				}
				await this.$loading.hide();
				this.listLoad = false;
			});
		},
		//现房获取数据
		async getListDataXFFn(searchObj, connect) {
			await this.$http.post('/spxf/business/house/list', { ...searchObj, ywxh: this.ywxh, ...this.pageData ,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}}, { bitload: false }).then(async res => {
				if(connect==true){
					this.listData = [...this.listData,...res.filter(val => {val.uuid = this.$bit.uuid();return val;})];
					console.log(this.listData)
				}else{
					this.listData = res.filter(val => {val.uuid = this.$bit.uuid();return val;});
					this.isLoad = false;
				}
				await this.$loading.hide();
				this.listLoad = false;
			});
		},
		//搜索
		async searchFn(item){
			this.dwlistDialog = false;
			this.searchData.grqch = item.grqch;
			this.searchData.zjhm = item.zjhm;
			await this.$loading.show();
			if(this.ywdy.hddy.llywmc.indexOf('存量房') != -1){
				await this.getListDataCLFFn(this.searchData);
			}else if(this.ywdy.hddy.llywmc.indexOf('期房') != -1){
				await this.getListDataQFFn(this.searchData);
			}else if(this.ywdy.hddy.llywmc.indexOf('现房') != -1){
				await this.getListDataXFFn(this.searchData);
			}	
		},
		//一体机人员信息展示
		userMes(){
			this.dialog=true
		},
		//保存人员信息
		async saveFn(){
			this.dialog=false
			await this.externalDevices.sendUserMes(this.staff).then(res=>{
				console.log(res)
			})
		},
		//选择图片
		imageFn(e) {
			let reader = new FileReader();
			reader.readAsDataURL(e);
			const that = this;
			reader.onload = function () {
				let imgbase64 = this.result;
				let img = new Image();
				img.src = imgbase64;
				img.onload = function () {
				that.dealImage(imgbase64, 1400, (dataurl) => {
					that.staff.staffimage=dataurl
				});
				};
			};
		},
		//图片压缩方法
		dealImage(base64, w, callback) {
			console.log('压缩前',base64.length/1024)
			var newImage = new Image();
			var quality = 0.6; //压缩系数0-1之间
			newImage.src = base64;
			newImage.setAttribute("crossOrigin", "Anonymous"); //url为外域时需要
			var imgWidth, imgHeight;
			var that=this;
			newImage.onload = function () {
				imgWidth = this.width;
				imgHeight = this.height;
				var canvas = document.createElement("canvas");
				var ctx = canvas.getContext("2d");
				if (Math.max(imgWidth, imgHeight) > w) {
				if (imgWidth > imgHeight) {
					canvas.width = w;
					canvas.height = (w * imgHeight) / imgWidth;
				} else {
					canvas.height = w;
					canvas.width = (w * imgWidth) / imgHeight;
				}
				} else {
				canvas.width = imgWidth;
				canvas.height = imgHeight;
				quality = 0.6;
				}
				ctx.clearRect(0, 0, canvas.width, canvas.height);
				ctx.drawImage(this, 0, 0, canvas.width, canvas.height);
				var base64 = canvas.toDataURL("image/jpeg", quality); //压缩语句
				console.log('压缩中',base64.length/1024)
				// 如想确保图片压缩到自己想要的尺寸,如要求在50-150kb之间，请加以下语句，quality初始值根据情况自定
				while (base64.length / 1024 > 150) {
					quality -= 0.01;
					base64 = canvas.toDataURL("image/jpeg", quality);
				}
				// 防止最后一次压缩低于最低尺寸，只要quality递减合理，无需考虑
				while (base64.length / 1024 < 50) {
					quality += 0.001;
					base64 = canvas.toDataURL("image/jpeg", quality);
				}
				console.log('压缩后',base64.length/1024)
				callback(base64.split(',')[1]); //必须通过回调函数返回，否则无法及时拿到该值
			};
		},
		//搜索1
		//1.输入全称 证件号码
		//2.实名认证
		//3.查询单位
		//4.选择身份以人查房
		async searchFn1() {
		  let params = {
				name:'cardOCR',//只读取身份证返回 cardbitKycFn读取身份证以后人脸核身才返回 bankcardOCR 读取银行卡信息signbitKycFn
				uuid:this.$bit.uuid(),
		  	}
			// 		  let params = {
			// 	name:'bitKycFn',//只读取身份证返回 cardbitKycFn读取身份证以后人脸核身才返回 bankcardOCR 读取银行卡信息signbitKycFn
			// 	uuid:this.$bit.uuid(),
			// 	hddy:{
			// 		sfsmrz:1
			// 	},
			// 	gr:{
			// 		grqch:'缪代旭',
			// 		zjhm:'510311199505042334'
			// 	}
		  	// }
			//   let params={
			// 	  name:'ht',//支付明细
			// 	  uuid:this.$bit.uuid,
			// 	  ywbh:'2021032400078',
			// 	  ywxh:'17719'
			//   }
			//   await this.externalDevices.seeHtorSqb(params).then(res=>{
			// 	  console.log(res)
			//   })
			await this.externalDevices.cardOCR(params).then(async res=>{
				console.log(res)
				this.searchData.grqch = res.value.grqch;
				this.searchData.zjhm = res.value.zjhm;
				await this.getDwListByZjhmFn(this.searchData);
			})	
		},
		//搜索2
		async searchFn2() {
			if(!this.searchData.grqch||this.searchData.grqch ==''||this.searchData.grqch ==' '||this.searchData.grqch ==null||this.searchData.grqch ==undefined){
				await this.$message.warning('请输入全称!');
				return false;
			}
			if(!this.searchData.zjhm||this.searchData.zjhm ==''||this.searchData.zjhm ==' '||this.searchData.zjhm ==null||this.searchData.zjhm ==undefined){
				await this.$message.warning('请输入证件号码!');
				return false;
			}
			await this.getDwListByZjhmFn(this.searchData);
		},
		//申请业务
		async goApplyFn(item) {
			let yzData = {};
			yzData.ywxh = this.ywxh;
			yzData.fwxx = [
				{
					hxh: item.hxh ? item.hxh : '',
					fbm: item.fbm ? item.fbm : '',
					bdcdyh: item.hdjdydm ? item.hdjdydm : ''
				}
			];
			if (this.versionType.indexOf('连云港') != -1) {
				if (!item.hdjdydm || item.hdjdydm.length != 28) {
					await this.$confirm(`该房产尚未落宗,请先点击在线匹配前去落宗!`, [{ text: '知道了' }]);
					return false;
				}
			}
			//判断能否做业务
			if (item.infoComplete && item.infoComplete == true) {
				if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
					item.sfcjdyyw = '是';
				}
				await this.$http.post('/v2/business/validateCanDone', yzData).then(async res => {
					if (this.$route.query.ywxlxh) {
						this.$bit.router.push(`/applyzy_staff?ywxlxh=${this.$route.query.ywxlxh}`, { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
					} else {
						this.$bit.router.push('/applyzy_staff', { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
					}
				});
			} else {
				await this.$confirm(`${item.infoCompleteTips}`, [{ text: '知道了' }]);
			}
		},
		//申请多套
		async goApplyFn1() {
			//判断：（选择长度大于1时）
			//1. 有且只有一个是住宅 其他的为车库或则车位
			//2.排序，将住宅放在第一个 以确保申请时，生成的业务编号第一个是住宅的，后续车库/车位的关联业务编号是住宅的，
			//即车库挂在住宅上
			if (this.selected.length > 1) {
				let iszz = false;
				let zzNo = 0;
				let hasQT = false;
				this.selected.forEach(val => {
					if (val.ghyt && val.ghyt.indexOf('住宅') != -1) {
						iszz = true;
						zzNo++;
					} else if ((val.ghyt && val.ghyt.indexOf('车库') == -1 && val.ghyt.indexOf('车位') == -1) || !val.ghyt) {
						hasQT = true;
					}
				});
		
				if (!iszz) {
					await this.$confirm(`请选择一套住宅!`, [{ text: '知道了' }]);
					return false;
				}
				if (zzNo != 1) {
					await this.$confirm(`只能有一套住宅!`, [{ text: '知道了' }]);
					return false;
				}
				if (hasQT) {
					await this.$confirm(`只能选择住宅和车库(或车位)!`, [{ text: '知道了' }]);
					return false;
				}
				this.selected.sort(a => {
					if (a.ghyt.indexOf('住宅') != -1) {
						return -1;
					} else {
						return 1;
					}
				});
			}
			//判断能否出售
			if (this.selected.length > 0) {
				let canNext = true;
				let tipTxt = '';
				this.selected.forEach((val, index) => {
					if (!val.infoComplete || val.infoComplete != true) {
						canNext = false;
						tipTxt = val.infoCompleteTips;
					}
					if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
						if (!val.sfcjdyyw || (val.sfcjdyyw != '是' && val.sfcjdyyw != '否')) {
							canNext = false;
							tipTxt = '请勾选车位是否抵押!';
						}
					}
					//多套时,权利人必须一致
					if (index > 0) {
						if (this.$bit.isGRFn(val)) {
							if (!(this.$bit.isAequalB(val.grqch, this.selected[0].grqch)&&this.$bit.isAequalB(val.zjlb, this.selected[0].zjlb)&&this.$bit.isAequalB(val.zjhm, this.selected[0].zjhm))) {
								canNext = false;
								tipTxt = '多套不动产的权利人应一致!';
							}
						} else {
							if (!this.$bit.isAequalB(val.grqch, this.selected[0].grqch)) {
								canNext = false;
								tipTxt = '多套不动产的权利人应一致!';
							}
						}
					}
				});
				if (canNext) {
					let yzData = {};
					yzData.ywxh = this.ywxh;
					yzData.fwxx = [...this.selected];
					await this.$http.post('/v2/business/validateCanDone', yzData).then(async res => {
						this.$bit.router.push(
							'/applyzy_staff',
							{
								ywxh: this.ywxh,
								...this.searchData,
								houseArr: this.selected
							},
							true
						);
					});
				} else {
					await this.$confirm(`${tipTxt}`, [{ text: '知道了' }]);
				}
			} else {
				await this.$confirm(`请选择不动产!`, [{ text: '知道了' }]);
			}
		},
		//楼盘表
		goLPBFn(item) {
			this.$bit.router.push(
				'/louPanBiao',
				{
					ywxh: this.ywxh,
					...this.searchData,
					...item,
					toRouter: 'applyzy_staff'
				},
				true
			);
		},
		//住宅+车位是否抵押
		sfcjdyywFn(sfcj, item) {
			item.sfcjdyyw = sfcj;
			return sfcj;
		},
		//根据身份证查单位列表
		async getDwListByZjhmFn(gr) {
			await this.$http.post('/businesszy/getDwListByZjhm', { zjhm: gr.zjhm }).then(async response => {
				let res = [];
				response.forEach(val=>{
					res.push({
						dwlb:val.dwlb,
						grqch:val.dwqch?val.dwqch:(val.grqch?val.grqch:''),
						zjhm:val.zjhm
					})
				})
				let arr = [...res,{dwlb:'1',grqch:gr.grqch,zjhm:gr.zjhm},{dwlb:'2',grqch:gr.grqch,zjhm:gr.zjhm}];
				let hash = {};
				this.dwlistData = arr.reduce((preVal,curVal)=>{
					 hash[curVal.id] ? '' : hash[curVal.id] = true && preVal.push(curVal);
					 return preVal;
				},[])
				console.log(arr,this.dwlistData)
				if(this.dwlistData.length==1){
					this.searchFn(this.dwlistData[0]);
				}else if(this.dwlistData.length>1){
					this.dwlistDialog = true;
				}	
			});
		},
		//按钮判断
		btnTypeFn(){
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let tipDivHeight = (this.$refs.tipDiv&&this.$refs.tipDiv.offsetHeight)?this.$refs.tipDiv.offsetHeight:0;
				let btnHeight = (this.$refs.btn&&this.$refs.btn.$el.offsetHeight)?this.$refs.btn.$el.offsetHeight:0;
				let searchDivHeight = (this.$refs.searchDiv&&this.$refs.searchDiv.offsetHeight)?this.$refs.searchDiv.offsetHeight:0;
				let selectDivHeight = (this.$refs.selectDiv&&this.$refs.selectDiv.offsetHeight)?this.$refs.selectDiv.offsetHeight:0;
				console.log(tipDivHeight,searchDivHeight,selectDivHeight,btnHeight);
				this.$refs.resultDiv.style.height = `calc(100% - ${btnHeight+tipDivHeight+searchDivHeight+selectDivHeight+12}px)`;
			},0)
			this.$loading.hide();
		}
	}
};
</script>

<style lang="scss" scoped>
.page-list{
	width: 100%;
	height: 100%;
	overflow: hidden;
}
.tip-div{
	padding:0 16px;
	text-align: center;
	line-height: 20px;
	span{
		display: block;
	}
}
.result-div{
	width: 100%;
	overflow: hidden;
	overflow-y: scroll;
}
.create-btn-div {
	position: fixed;
	right: 60px;
	bottom: 100px;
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
.select-div{
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	padding-right: 16px;
}
.list-item{
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	min-height: initial;
	line-height: 22px;
	padding: 10px;
	font-size: 16px;
}
@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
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
