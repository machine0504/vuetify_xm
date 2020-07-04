<template>
  <v-container class="pa-3" v-if="!isLoad">
   <v-card class="mx-auto" max-width="450" elevation="12">
	 <v-row justify="center" style="padding-top:30px">
		 <span></span>
	 </v-row>
     <v-row justify="center" style="padding-top:15px">
       <v-img class="white--text align-end" :src="codeUrl" max-width="300" max-height="300"></v-img>
     </v-row>
     <v-row justify="center">
       <v-card-actions>
         <v-btn color="indigo" class="ma-2 white--text" outlined>
           <v-icon right dark>mdi-share-variant</v-icon>分享
         </v-btn>
         <v-btn color="primary" class="ma-2 white--text" outlined @click="getCodeUrlFn">
           <v-icon right dark>mdi-reply-outline</v-icon>刷新
         </v-btn>
       </v-card-actions>
     </v-row>
   </v-card>
  </v-container>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {
		isLoad:true,
      shareContent:'',
	  codeUrl:''
    };
  },
  async created() {
	  window.scrollTo(0,0);
	if(this.$route.query.share){
		this.shareContent = decodeURIComponent(this.$route.query.share);
		this.getCodeUrlFn()
	}
  },
  methods: {
	//获取code图片
	async getCodeUrlFn(){
		await this.$loading.show();
		let formdata = new FormData();
		formdata.append("content", this.shareContent);
		formdata.append("ywbh", this.$route.query.ywbh?this.$route.query.ywbh:'');
		formdata.append("type", "base64");
		let timer = setTimeout(async ()=>{
			clearTimeout(timer)
			await this.$api.qRCode(formdata).then(async res => {
			  this.codeUrl='data:image/jpeg;base64,'+res;
			  this.isLoad = false;
			  await this.$loading.hide();
			});
		},300)
	}
  }
};
</script>