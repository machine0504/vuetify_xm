<template>
  <v-container>
    <id-card-read-tl btnType=1 @read="idCardReadTlFn"></id-card-read-tl>
    <v-card class="pa-3">
        <v-alert text color="info">
            <h4 style="margin-bottom:20px;" class="headline"><v-icon large color="info">mdi-account-search</v-icon>当前用户</h4>
            <template>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                    <v-col cols="6" class="text-left">
                    姓名：
                    </v-col>
                    <v-col cols="6" class="text-right">
                    {{grqch}}
                    </v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                    <v-col cols="6" class="text-left">
                    身份证号：
                    </v-col>
                    <v-col cols="6" class="text-right">
                    {{zjhm}}
                    </v-col>
                </v-row>
            </template>
        </v-alert>

        <v-alert text color="info">
            <h4 style="margin-bottom:20px;" class="headline"><v-icon large color="info">mdi-text-box-search</v-icon>证件列表</h4>
            <template>
                <v-btn class="add-btn" depressed color="primary" @click="showFn">
                    <span style="font-size: 16px;"><v-icon size="18" style="width: 10px;margin-top: 0px;margin-right: 4px;">mdi-file-video-outline</v-icon>扫描</span>
                </v-btn>
                <div v-if="captureDeviceTlShow">
			        <capture-device-tl :data="zjlistData" :ywbh="ywbh" @upload="captureUploadFn" @hide="hideFn"></capture-device-tl>
                </div>
            </template>
        </v-alert>
    </v-card>
  </v-container>
</template>

<script>
  export default {
    data () {
      return {
          grqch:'',
          zjhm:'',
          zjlistData:[],
          ywbh:'',
          captureDeviceTlShow:false
      }
    },
	components: {
        idCardReadTl: () => import('@/components/idCardReadTl/idCardReadTl'),
        captureDeviceTl: () => import('@/components/captureDeviceTl/captureDeviceTl2')
	},
    methods: {
		//设备上传
		captureUploadFn(e){
			console.log('设备上传图片成功')
			this.zjlistData.forEach(val=>{
				if(val.wjxh==e.wjxh){
					console.log(123)
					val.uploadList.push(e.res)
				}
			})
        },
		hideFn(){
			this.captureDeviceTlShow = false;
		},
		showFn(){
			this.captureDeviceTlShow = true;
		},
		//读取身份证
		idCardReadTlFn(res){
            console.log("idCardReadTlFn===");
            console.log(res);
			this.grqch = res.partyName;
			this.zjhm = res.certNumber;
		},
    },
  }
</script>