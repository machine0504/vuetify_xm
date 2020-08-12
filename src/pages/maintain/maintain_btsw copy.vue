<template>
	<div class="pa-3">
		<template>
			<div class="modules-div" style="margin-bottom:30px;">
				<div class="bit-title"><bit-title title="用户模块"></bit-title></div>
				<div class="modules-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="行政区划" v-model="yhmk.xzqh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位名称" v-model="yhmk.yhdwmc"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位证件号码" v-model="yhmk.yhdwzjhm"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="模块名称" v-model="yhmk.mkmc"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="说明" v-model="yhmk.sm"></bit-input></v-col>
							</v-row>
						</v-card-text>
						
						<div class="modules-div">
							<div class="btn-div">
								<v-row justify="center">
									<template>
										<v-col cols="11" sm="11" md="4" lg="4">
											<v-btn class="mt-2" x-large block color="primary" @click="submit_yhmk">保存</v-btn>
										</v-col>
									</template>
								</v-row>
							</div>
						</div>
					</v-card>
				</div>
			</div>
		</template>

		<template>
			<div class="modules-div" style="margin-bottom:30px;">
				<div class="bit-title"><bit-title title="入口"></bit-title></div>
				<div class="modules-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="行政区划" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位名称" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位证件号码" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="入口系统名称" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="说明" v-model="aaa"></bit-input></v-col>
							</v-row>
						</v-card-text>
						
						<div class="modules-div">
							<div class="btn-div">
								<v-row justify="center">
									<template>
										<v-col cols="11" sm="11" md="4" lg="4">
											<v-btn class="mt-2" x-large block color="primary" @click="submit">保存</v-btn>
										</v-col>
									</template>
								</v-row>
							</div>
						</div>
					</v-card>
				</div>
			</div>
		</template>

		<template>
			<div class="modules-div" style="margin-bottom:30px;">
				<div class="bit-title"><bit-title title="空间"></bit-title></div>
				<div class="modules-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="行政区划" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位名称" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位证件号码" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="空间坐标" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="说明" v-model="aaa"></bit-input></v-col>
							</v-row>
						</v-card-text>
						
						<div class="modules-div">
							<div class="btn-div">
								<v-row justify="center">
									<template>
										<v-col cols="11" sm="11" md="4" lg="4">
											<v-btn class="mt-2" x-large block color="primary" @click="submit">保存</v-btn>
										</v-col>
									</template>
								</v-row>
							</div>
						</div>
					</v-card>
				</div>
			</div>
		</template>

		<template>
			<div class="modules-div" style="margin-bottom:30px;">
				<div class="bit-title"><bit-title title="云服务器地址"></bit-title></div>
				<div class="modules-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="行政区划" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位名称" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位证件号码" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="服务器类别" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="数据库名称" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="uriIP" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="uri域名" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="说明" v-model="aaa"></bit-input></v-col>
							</v-row>
						</v-card-text>
						
						<div class="modules-div">
							<div class="btn-div">
								<v-row justify="center">
									<template>
										<v-col cols="11" sm="11" md="4" lg="4">
											<v-btn class="mt-2" x-large block color="primary" @click="submit">保存</v-btn>
										</v-col>
									</template>
								</v-row>
							</div>
						</div>
					</v-card>
				</div>
			</div>
		</template>

		<template>
			<div class="modules-div" style="margin-bottom:30px;">
				<div class="bit-title"><bit-title title="输出"></bit-title></div>
				<div class="modules-content">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="行政区划" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位名称" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="用户单位证件号码" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="输出报告维护类别" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="业务类别" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="输出报告类别" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="输出报告名称" v-model="aaa"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="说明" v-model="aaa"></bit-input></v-col>
							</v-row>
						</v-card-text>
						
						<div class="modules-div">
							<div class="btn-div">
								<v-row justify="center">
									<template>
										<v-col cols="11" sm="11" md="4" lg="4">
											<v-btn class="mt-2" x-large block color="primary" @click="submit">保存</v-btn>
										</v-col>
									</template>
								</v-row>
							</div>
						</div>
					</v-card>
				</div>
			</div>
		</template>


	</div>
</template>
<script>
export default {
    components:{},
	data(){
	    return{
			aaa:"",
			yhmk:{
				xzqh:"",
				yhdwmc:"",
				yhdwzjhm:"",
				mkmc:"",
				sm:""
			},
			RK:{
				XZQH:"",
				YHDWMC:"",
				YHDWZJHM:"",
				RKXTMC:"",
				SM:"",
			}
	    }
	},
	async mounted() {

	},
	async created() {
		this.getAllTable();
	},
	methods:{
		getAllTable(){
			this.$http.post('/bms/maintain/page/bms_yhmk', {currPageNo:1,pageSize:10}).then(res => {

			});
		},
		submit(){

		},
		submit_yhmk(){
			this.$http.post('/bms/maintain/save/bms_yhmk', this.yhmk).then(res => {

			});
		}
	}
	
}
</script>
<style lang="scss" scoped>

</style>
