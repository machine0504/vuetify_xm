<template>
	<v-container>
		<v-form>
			<v-row align="center">
				<v-col v-for="(item1,index1) in uoloadList" :key="index1" cols="4" lg="2" xl="1">
					<v-img
						:src="jzBase64(item1)"
						v-if="item1 && (item1.suffix=='jpg'|| item1.suffix=='png')"
						v-model="zyModel"
						width="100"
						height="100"
						:lazy-src="imgload"
						@click="previewImg(item1.halfZjlj)"
						class="content"
					>
						<v-row justify="center" v-if="uploadUnable">
							<v-col>
								<v-img
									src="@/assets/deleteerr.png"
									width="25"
									height="25"
									@click="deleteImg($event,item1)"
								></v-img>
							</v-col>
						</v-row>
					</v-img>
					<!-- 非图片展示 -->
					<v-img
						src="@/assets/imgerr.jpg"
						v-else
						v-model="zyModel"
						width="100"
						height="100"
						class="content"
					>
						<v-row justify="center" v-if="uploadUnable">
							<v-col>
								<v-img
									src="@/assets/deleteerr.png"
									width="25"
									height="25"
									@click="deleteImg($event,item1)"
								></v-img>
							</v-col>
						</v-row>
					</v-img>
				</v-col>
				<v-col cols="4" lg="2" xl="1" v-if="uploadUnable">
					<div class="upload">
						<img src="@/assets/add.png" alt />
						<input type="file" @change="uploadFile1($event)" class="upload-file" ref="inputer" mutiple="mutiple" :capture="platform?ios:android"/>
					</div>
				</v-col>
			</v-row>
			<canvas id="myCanvas" v-show="show"></canvas>
		</v-form>
	</v-container>
</template>
<script>
/*eslint-disable*/
// import axios from "axios";
	import { zy_save_photo,zy_del_photo,zy_get_photo } from '@/apis/ctt-yw/zy.js'
	export default {
		data() {
			return {
				valueUrl: "",
				fileInfo: [],
				loading: {
					uploadIsLoading: false
				},
				show: false,
				imgshow: false,
				imgload:'@/assets/loading.gif',
				// imgload: require("@/assets/loading.gif"),
				uoloadList: [],
				platform: true, //终端判断
				android: "camera",
				ios: false
			};
		},
		props: {
			value: String,
			ywbh: {
				type: String | Number,
				required: true
			},
			zyid: {
				type: String | Number,
				required: true
			},
			zylx: {
				type: String,
				required: true
			},
			uploadUnable: {
				type: Boolean,
				default: false
			},
			errimgsrc: {
				type: String,
				default: "@/assets/imgerr.jpg"
			},
			wjxh: {
				type: String | Number,
				required: true
			},
			wjmc: {
				type: String,
				required: true
			}
		},
		computed:{
			zyModel: {
			    get() {
			        return this.value
			    },
			    set(val) {
			        this.$emit('input', val)
			    }
			},
		},
		mounted() {
		},
		created(){
			if (/iphone/i.test(navigator.userAgent)) {
				this.platform = true;
			} else if (/Android/i.test(navigator.userAgent)) {
				this.platform = false;
			}
			if(this.zyid){
				let pData={
					zyid:this.zyid,
					zylx:this.zylx,
					zjxh:this.wjxh,
					zjmc:this.wjmc
				}
				zy_get_photo(pData).then(res => {
					if(res.fileBase64){
						this.uoloadList = []
						for (let i in res.fileBase64){
							let _item = {
								zjmc: res.zjmc,
								zjxh: res.zjxh,
								zyid: res.zyid,
								zylx: res.zylx,
								suffix:i.substring(i.lastIndexOf('.')+1),
								zjlj:res.urlPrefix+i,
								halfZjlj:i,
								base64:res.fileBase64[i],
							}
							this.uoloadList.push(_item)
						}
					}
				})
			}
		},
		methods: {
			//展示图片
			jzBase64(item1){
				let info = 'data:image/png;base64,'+item1.base64
				return info
			},
			//上传文件
			uploadFile1(e) {
				const that = this;
				let file = e.target.files[0];
				let type = file.type.split("/")[0];
				let suffix = file.name.substring(file.name.lastIndexOf('.')+1)
				this.getBase64(file).then(resBase64 => {
					let pdata={
						zyid:that.zyid,
						zylx:that.zylx,
						ywbh: that.ywbh,
						fileBase64:resBase64.split(',')[1],
						suffix:suffix,
						zjxh: that.wjxh,
						zjmc: that.wjmc,
					}
					zy_save_photo(pdata).then(res => {
						let info = ""
						let arr = []
						for(let j=0;j<this.uoloadList.length;j++){
							arr.push(this.uoloadList[j].halfZjlj)
						}
						for (let i in res.fileBase64){
							if(arr.indexOf(i)==-1){
								let _item = {
									zjmc: res.zjmc,
									zjxh: res.zjxh,
									zyid: that.zyid,
									zylx: res.zylx,
									suffix:i.substring(i.lastIndexOf('.')+1),
									zjlj:res.urlPrefix+i,
									halfZjlj:i,
									base64:res.fileBase64[i],
								}
								this.uoloadList.push(_item)
							}
							info+=('['+i+']');
						}
						this.zyModel=info
						e.target.value=''
					})
				})
			},
			//删除文件
			deleteImg(e, item) {
				const that = this;
				//阻止冒泡
				e.stopPropagation();
				let pData={
					zyid:that.zyid,
					zylx:item.zylx,
					zjxh:item.zjxh,
					zjmc:item.zjmc,
					zjlj:item.halfZjlj
				}
				zy_del_photo(pData).then(res => {
					this.uoloadList=this.uoloadList.filter(v=>{
						return v.halfZjlj!==item.halfZjlj
					})
					let info = ""
					for (let i in res.fileBase64){
						info+=('['+i+']');
					}
					this.zyModel=info
				})
			},
			//预览图片
			previewImg(_halfZjlj) {
				let newarray = [];
				let index = 0
				for (let i=0; i < this.uoloadList.length; i++){
					if(this.uoloadList[i].suffix=='jpg'|| this.uoloadList[i].suffix=='png'){
						newarray.push(this.uoloadList[i].zjlj)
						if(_halfZjlj==this.uoloadList[i].halfZjlj){
							index=newarray.length-1
						}
					}
				}
				// newarray=this.uoloadList.map(v=>{
				// 		return this.$bit.returnImgUrl(v)
				// })
				this.$imagePreview({
					images: newarray,
					index: index
				});
				// console.log('打印下previewImg中_halfZjlj',_halfZjlj)
				// console.log('打印下previewImg中this.uoloadList',this.uoloadList)
				// console.log('打印下previewImg中newarray',newarray)
				// console.log('打印下previewImg中index',index)
			},
			//文件转base64
			getBase64(file) {
				return new Promise((resolve, reject) => {
					let reader = new FileReader();
					let fileResult = "";
					reader.readAsDataURL(file);
					reader.onload = function() {
						fileResult = reader.result;
					};
					reader.onerror = function(error) {
						reject(error);
					};
					reader.onloadend = function() {
						resolve(fileResult);
					};
				});
			},
		}
	};
</script>
<style scoped>
	.upload-file {
		width: 90px !important;
		height: 90px !important;
		opacity: 0;
		padding-top: 0px !important;
		margin-top: 0px !important;
		z-index: 1;
	}
	.upload {
		width: 90px;
		height: 100px;
		border: 1px dashed #8a8a8a;
		border-radius: 10px;
		position: relative;
		display: flex;
		flex-wrap: wrap;
	}
	.upload img {
		width: 30px;
		height: 30px;
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		border-radius: 20px;
	}
</style>